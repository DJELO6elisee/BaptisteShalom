const pool = require('../config/database');

// Fonction simplifiée pour créer les soldes des versements (gérée par le trigger SQL)
const createStudentInstallmentBalancesManually = async(studentId, classId, schoolYear) => {
    console.log(`[DEBUG] Création des soldes gérée par le trigger SQL pour étudiant ${studentId}`);
    // Cette fonction est maintenant simplifiée car le trigger SQL s'occupe de tout
    return;
};

// Fonction utilitaire simplifiée pour l'insertion de paiements
const safeInsertPayment = async(connection, paymentData) => {
    try {
        // Insertion simple sans gestion de collation (corrigée au niveau SQL)
        let query, params;

        if (paymentData.classId) {
            // Insertion avec class_id
            query = 'INSERT INTO payments (student_id, amount, payment_date, status, payment_method, school_year, class_id, created_by) VALUES (?, ?, NOW(), ?, ?, ?, ?, ?)';
            params = [paymentData.studentId, paymentData.amount, 'completed', 'cash', paymentData.schoolYear, paymentData.classId, paymentData.userId];
        } else {
            // Insertion sans class_id
            query = 'INSERT INTO payments (student_id, amount, payment_date, status, payment_method, school_year, created_by) VALUES (?, ?, NOW(), ?, ?, ?, ?)';
            params = [paymentData.studentId, paymentData.amount, 'completed', 'cash', paymentData.schoolYear, paymentData.userId];
        }

        const [result] = await connection.query(query, params);

        // Gérer manuellement la logique du trigger si nécessaire
        if (paymentData.handleSurplus) {
            await handlePaymentSurplus(connection, paymentData.studentId, paymentData.schoolYear, paymentData.userId);
        }

        return result;
    } catch (error) {
        console.error('[ERROR] Erreur lors de l\'insertion du paiement:', error);
        throw error;
    }
};

// Fonction pour gérer manuellement le surplus des paiements
const handlePaymentSurplus = async(connection, studentId, schoolYear, userId) => {
    try {
        console.log(`[DEBUG] Gestion du surplus pour l'étudiant ${studentId}`);

        // Récupérer les informations de l'étudiant
        const [studentInfo] = await connection.query(`
            SELECT 
                e.class_id,
                CASE WHEN sa.is_assigned = 1 THEN 'assigned' ELSE 'non_assigned' END as payment_type,
                CASE 
                    WHEN sa.is_assigned = 1 THEN l.registration_fee_assigned 
                    ELSE l.registration_fee_non_assigned 
                END as registration_fee
            FROM enrollments e
            JOIN classes c ON e.class_id = c.id
            JOIN levels l ON c.level_id = l.id
            LEFT JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
            WHERE e.student_id = ? 
            AND e.status = 'active' 
            AND e.school_year = ?
        `, [studentId, schoolYear]);

        if (studentInfo.length === 0) {
            console.log(`[DEBUG] Aucune information trouvée pour l'étudiant ${studentId}`);
            return;
        }

        const { class_id, payment_type, registration_fee } = studentInfo[0];
        console.log(`[DEBUG] Étudiant ${studentId}: classe=${class_id}, type=${payment_type}, frais=${registration_fee}`);

        // Récupérer le total des paiements
        const [payments] = await connection.query(`
            SELECT COALESCE(SUM(amount), 0) as total_payments
            FROM payments 
            WHERE student_id = ? 
            AND school_year = ?
            AND (status = 'completed' OR status = 'paid' OR status = 'bon')
        `, [studentId, schoolYear]);

        const totalPayments = payments[0].total_payments;
        const surplus = totalPayments - registration_fee;

        console.log(`[DEBUG] Total paiements: ${totalPayments}, Surplus: ${surplus}`);

        if (surplus > 0) {
            // Récupérer TOUS les versements dans l'ordre chronologique
            const [installments] = await connection.query(`
                SELECT li.id, li.installment_number
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ? 
                AND li.payment_type = ?
                ORDER BY li.installment_number
            `, [class_id, payment_type]);

            if (installments.length > 0) {
                console.log(`[DEBUG] Répartition du surplus ${surplus} sur ${installments.length} versements`);

                // Répartir le surplus sur tous les versements dans l'ordre chronologique
                let remainingSurplus = surplus;

                for (const installment of installments) {
                    if (remainingSurplus <= 0) break;

                    // Vérifier le solde actuel du versement
                    const [currentBalance] = await connection.query(
                        `SELECT sib.balance, sib.amount_paid FROM student_installment_balances sib
                         WHERE sib.student_id = ? AND sib.level_installment_id = ? AND sib.school_year = ?`, [studentId, installment.id, schoolYear]
                    );

                    const currentBalanceAmount = currentBalance[0] ? currentBalance[0].balance : 0;

                    if (currentBalanceAmount > 0) {
                        const amountToApply = Math.min(remainingSurplus, currentBalanceAmount);

                        // Insérer le paiement de versement
                        await connection.query(`
                            INSERT INTO installment_payments (
                                level_installment_id, student_id, amount_paid, payment_method, 
                                status, description, created_by, school_year
                            ) VALUES (?, ?, ?, 'cash', 'completed', ?, ?, ?)
                        `, [installment.id, studentId, amountToApply, `Surplus inscription - versement ${installment.installment_number}`, userId, schoolYear]);

                        // Mettre à jour le solde en calculant correctement le balance
                        // D'abord, récupérer le nouveau amount_paid total
                        const [newAmountPaid] = await connection.query(`
                            SELECT (amount_paid + ?) as new_amount_paid, total_amount
                            FROM student_installment_balances 
                            WHERE student_id = ? 
                            AND level_installment_id = ? 
                            AND school_year = ?
                        `, [amountToApply, studentId, installment.id, schoolYear]);

                        if (newAmountPaid.length > 0) {
                            const newAmountPaidTotal = newAmountPaid[0].new_amount_paid;
                            const totalAmount = newAmountPaid[0].total_amount;
                            const newBalance = totalAmount - newAmountPaidTotal;

                            // Maintenant mettre à jour avec les bonnes valeurs
                            await connection.query(`
                                UPDATE student_installment_balances 
                                SET amount_paid = ?,
                                    balance = ?,
                                    last_payment_date = NOW()
                                WHERE student_id = ? 
                                AND level_installment_id = ? 
                                AND school_year = ?
                            `, [newAmountPaidTotal, newBalance, studentId, installment.id, schoolYear]);
                        }

                        remainingSurplus -= amountToApply;
                        console.log(`[DEBUG] Surplus de ${amountToApply} F CFA appliqué au versement ${installment.installment_number}, reste: ${remainingSurplus}`);
                    } else {
                        console.log(`[DEBUG] Versement ${installment.installment_number} déjà soldé, passage au suivant`);
                    }
                }

                console.log(`[DEBUG] Surplus total appliqué avec succès, montant restant: ${remainingSurplus}`);
            } else {
                console.log(`[DEBUG] Aucun versement trouvé pour la classe ${class_id} et le type ${payment_type}`);
            }
        } else {
            console.log(`[DEBUG] Pas de surplus à appliquer`);
        }
    } catch (error) {
        console.error(`[ERROR] Erreur lors de la gestion du surplus:`, error);
        throw error;
    }
};
const nodemailer = require('nodemailer');
const { getCurrentSchoolYear } = require('../config/schoolYear');
const bcrypt = require('bcrypt');

// Helper function to get available school years
async function getAvailableSchoolYears() {
    try {
        const [years] = await pool.query('SELECT DISTINCT school_year FROM grades ORDER BY school_year DESC');
        return years.map(row => row.school_year);
    } catch (error) {
        console.error('Error getting available school years:', error);
        return [];
    }
}

// Fonction pour vérifier si l'année scolaire est fermée
async function isSchoolYearClosed(connection) {
    try {
        const [rows] = await connection.query(
            'SELECT is_active FROM school_years WHERE is_current = 1 LIMIT 1'
        );
        return rows.length > 0 ? !rows[0].is_active : false;
    } catch (error) {
        console.error('Erreur lors de la vérification du statut de l\'année scolaire:', error);
        return false;
    }
}

console.log('=== [DEBUG] Ceci est le bon fichier studentController.js chargé ===');
console.log('=== [DEBUG] studentController.js VRAIMENT CHARGÉ ===', __filename);

// Fonction utilitaire pour calculer la situation financière d'un élève
async function getStudentFinancialSummary(connection, studentId, classId, schoolYear, isAssignedParam) {
    // 1. Montant de la classe
    let class_amount = 0;
    let is_assigned = isAssignedParam;
    if (classId) {
        const [classInfo] = await connection.query('SELECT l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [classId]);
        if (typeof is_assigned === 'undefined' || is_assigned === null) {
            // Récupérer le statut d'affectation depuis la table student_assignments
            const [assignmentRows] = await connection.query(
                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [studentId, schoolYear]
            );
            if (assignmentRows.length > 0) {
                is_assigned = assignmentRows[0].is_assigned;
            } else {
                // Si pas d'entrée dans student_assignments, utiliser 0 par défaut
                is_assigned = 0;
            }
        }
        if (classInfo.length > 0) {
            class_amount = (is_assigned == 0) ? Number(classInfo[0].amount_non_assigned) : Number(classInfo[0].amount);
        }
    }
    // 2. Réductions actives et approuvées (montants fixes et pourcentages)
    const [discounts] = await connection.query(
        `SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
         FROM student_discounts sd
         JOIN discount_types dt ON sd.discount_type_id = dt.id
         WHERE sd.student_id = ? AND LOWER(sd.school_year) = LOWER(?) AND sd.is_active = 1 AND sd.approved_by IS NOT NULL`, [studentId, schoolYear]
    );

    let total_discount = 0;
    discounts.forEach(discount => {
        // TOUJOURS utiliser le montant saisi, peu importe le type de réduction
        total_discount += Number(discount.amount) || 0;
    });
    total_discount = Math.round(total_discount * 100) / 100;
    // 3. Total payé
    const [payments] = await connection.query(
        `SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND LOWER(school_year) = LOWER(?) AND (status = 'completed' OR status = 'paid')`, [studentId, schoolYear]
    );
    const total_paid = payments[0] && payments[0].total_paid ? Number(payments[0].total_paid) : 0;
    // 4. Reste à payer
    const reste_a_payer = Math.max(0, class_amount - total_discount - total_paid);
    // Calculer le total payé incluant les réductions
    const total_paid_including_discounts = total_paid + total_discount;

    return {
        class_amount,
        total_discount,
        total_paid,
        total_paid_including_discounts,
        reste_a_payer,
        is_assigned
    };
}

const studentController = {
        // Obtenir le résumé financier d'un étudiant
        getStudentFinancialSummary: async(req, res) => {
            try {
                const { studentId } = req.params;
                const { school_year } = req.query;
                const selectedSchoolYear = school_year || getCurrentSchoolYear();

                // Vérifier que l'étudiant existe et récupérer sa classe
                const [student] = await pool.query(`
                    SELECT s.*, e.class_id, l.amount, l.amount_non_assigned
                    FROM students s
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = ?
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    WHERE s.id = ?
                `, [selectedSchoolYear, studentId]);

                if (student.length === 0) {
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                const studentData = student[0];
                const summary = await getStudentFinancialSummary(pool, studentId, studentData.class_id, selectedSchoolYear, studentData.is_assigned);

                res.json({
                    ...summary,
                    montant_du: summary.reste_a_payer, // Alias pour compatibilité
                    tuition_fee: summary.class_amount // Alias pour compatibilité
                });
            } catch (error) {
                console.error('[ERROR STUDENT] Exception attrapée:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir tous les étudiants
        getAllStudents: async(req, res) => {
            try {
                const { class_id, level, gender, age_range, quartier, moyenne_min, moyenne_max, parent_code, school_year } = req.query;
                // Utiliser l'année scolaire du query param si présente, sinon année courante
                const selectedSchoolYear = school_year || getCurrentSchoolYear();

                console.log('[DEBUG] getAllStudents appelé avec school_year:', selectedSchoolYear);

                // Si c'est un parent, forcer le parent_code à celui de son token
                if (req.user.role === 'parent') {
                    if (!req.user.parent_code) {
                        return res.status(403).json({ message: "Accès interdit." });
                    }
                }

                // Requête simplifiée pour éviter les erreurs
                let query = `
                SELECT 
                    s.id, s.user_id, s.first_name, s.last_name, s.date_of_birth, s.gender, s.nationality, s.birth_place, s.city, s.registration_number, 
                    s.registration_mode, s.address, s.phone, s.previous_school, s.previous_class,
                    s.photo_path,
                    u.email, 
                    c.name as classe,
                    c.id as class_id,
                    l.amount,
                    l.amount_non_assigned,
                    l.display_name as level_name,
                    s.parent_first_name, s.parent_last_name, s.parent_phone, s.parent_email, s.parent_contact,
                  CASE 
                    WHEN e.id IS NOT NULL THEN 'finalized'
                    WHEN s.registration_mode = 'online' THEN 'finalized'
                    ELSE 'onsite'
                  END AS registration_status
                FROM students s 
                LEFT JOIN users u ON s.user_id = u.id
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = ?
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE (e.id IS NOT NULL OR s.registration_mode = 'online')
            `;

                const whereClauses = [];
                const params = [selectedSchoolYear];

                // Si c'est un parent, on force le filtre sur son parent_code
                if (req.user.role === 'parent') {
                    whereClauses.push('s.parent_code = ?');
                    params.push(req.user.parent_code);
                } else if (parent_code) {
                    whereClauses.push('s.parent_code = ?');
                    params.push(parent_code);
                }
                if (class_id) {
                    whereClauses.push('c.id = ?');
                    params.push(class_id);
                }
                if (level) {
                    whereClauses.push('l.id = ?');
                    params.push(level);
                }
                if (gender) {
                    if (gender === 'Masculin') {
                        whereClauses.push("LOWER(s.gender) IN ('masculin', 'm', 'homme')");
                    } else if (gender === 'Féminin') {
                        whereClauses.push("LOWER(s.gender) IN ('féminin', 'f', 'femme')");
                    }
                }
                if (quartier) {
                    whereClauses.push('s.city LIKE ?');
                    params.push(`%${quartier}%`);
                }
                if (age_range) {
                    const eighteenYearsAgo = new Date();
                    eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);
                    if (age_range === 'majeur') {
                        whereClauses.push('s.date_of_birth <= ?');
                        params.push(eighteenYearsAgo);
                    } else if (age_range === 'mineur') {
                        whereClauses.push('s.date_of_birth > ?');
                        params.push(eighteenYearsAgo);
                    }
                }
                // Ajout du filtre par matricule
                if (req.query.registration_number) {
                    whereClauses.push('s.registration_number = ?');
                    params.push(req.query.registration_number);
                    // Si on cherche par matricule, ne pas filtrer sur l'inscription active mais garder les étudiants en ligne
                    query = query.replace('WHERE (e.id IS NOT NULL OR s.registration_mode = \'online\')', 'WHERE 1=1');
                }

                if (whereClauses.length > 0) {
                    query += ' AND ' + whereClauses.join(' AND ');
                }

                console.log('[DEBUG] Requête SQL:', query);
                console.log('[DEBUG] Paramètres:', params);

                const [studentsWithDuplicates] = await pool.query(query, params);

                console.log('[DEBUG] Nombre d\'étudiants trouvés:', studentsWithDuplicates.length);

                // Retirer les doublons en JavaScript pour une robustesse maximale
                const students = Array.from(studentsWithDuplicates.reduce((map, student) => {
                    if (!map.has(student.id)) {
                        map.set(student.id, student);
                    }
                    return map;
                }, new Map()).values());

                console.log('[DEBUG] Nombre d\'étudiants après déduplication:', students.length);

                // Calculer les informations financières pour chaque étudiant
                for (const student of students) {
                    try {
                        // Récupérer le class_id si manquant
                        let classId = student.class_id;
                        if (!classId) {
                            const [enrollments] = await pool.query(
                                'SELECT class_id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = "active" LIMIT 1', [student.id, selectedSchoolYear]
                            );
                            if (enrollments.length > 0) {
                                classId = enrollments[0].class_id;
                            }
                        }

                        // Récupérer le statut d'affectation
                        let isAssigned = 0;
                        if (classId) {
                            const [assignmentRows] = await pool.query(
                                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student.id, selectedSchoolYear]
                            );
                            if (assignmentRows.length > 0) {
                                isAssigned = assignmentRows[0].is_assigned;
                            }
                        }
                        student.is_assigned = isAssigned;

                        // Récupérer le montant de la classe depuis la table levels
                        let montantClasse = 0;
                        if (classId) {
                            const [classInfo] = await pool.query(
                                'SELECT l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [classId]
                            );
                            if (classInfo.length > 0) {
                                montantClasse = isAssigned ? Number(classInfo[0].amount) : Number(classInfo[0].amount_non_assigned);
                            }
                        }

                        // Récupérer les réductions
                        const [discounts] = await pool.query(
                            `SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                             FROM student_discounts sd
                             JOIN discount_types dt ON sd.discount_type_id = dt.id
                             WHERE sd.student_id = ? AND LOWER(sd.school_year) = LOWER(?) AND sd.is_active = 1 AND sd.approved_by IS NOT NULL`, [student.id, selectedSchoolYear]
                        );

                        let total_discount = 0;
                        discounts.forEach(discount => {
                            total_discount += Number(discount.amount) || 0;
                        });
                        total_discount = Math.round(total_discount * 100) / 100;

                        // Récupérer le total payé
                        const [payments] = await pool.query(
                            `SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND LOWER(school_year) = LOWER(?) AND (status = 'completed' OR status = 'paid')`, [student.id, selectedSchoolYear]
                        );
                        const total_paid = payments[0] && payments[0].total_paid ? Number(payments[0].total_paid) : 0;

                        // Calculer les totaux
                        const total_paid_including_discounts = total_paid + total_discount;
                        student.class_amount = montantClasse;
                        student.total_due = montantClasse;
                        student.total_discount = total_discount;
                        student.total_paid = total_paid;
                        student.total_paid_including_discounts = total_paid_including_discounts;
                        student.reste_a_payer = Math.max(0, montantClasse - total_discount - total_paid);
                        student.reductions = discounts;

                    } catch (studentError) {
                        console.error(`[ERROR] Erreur lors du traitement de l'étudiant ${student.id}:`, studentError);
                        // Continuer avec les autres étudiants même si un échoue
                        student.class_amount = 0;
                        student.total_due = 0;
                        student.total_discount = 0;
                        student.total_paid = 0;
                        student.total_paid_including_discounts = 0;
                        student.reste_a_payer = 0;
                        student.reductions = [];
                    }
                }

                console.log('[DEBUG] Traitement terminé, envoi de la réponse');
                res.json(students);
            } catch (error) {
                console.error("Erreur lors de la récupération de la liste des élèves:", error);
                console.error("Stack trace:", error.stack);
                res.status(500).json({
                    message: "Erreur lors du chargement des étudiants",
                    details: error.message,
                    stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
                });
            }
        },

        // Obtenir un étudiant par ID
        getStudentById: async(req, res) => {
            let connection;
            try {
                connection = await pool.getConnection();
                const { school_year } = req.query;
                const studentId = req.params.id;

                // Vérifier si l'utilisateur connecté est un étudiant et s'il essaie d'accéder à ses propres données
                if (req.user.role === 'student') {
                    // Récupérer l'ID de l'étudiant connecté
                    const [currentStudent] = await connection.query(
                        'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                    );

                    if (currentStudent.length === 0) {
                        return res.status(404).json({ message: 'Étudiant non trouvé' });
                    }

                    // Vérifier si l'étudiant essaie d'accéder à ses propres données
                    if (currentStudent[0].id != studentId) {
                        return res.status(403).json({ message: 'Accès non autorisé' });
                    }
                }
                // Si une année scolaire est spécifiée, vérifier l'inscription
                if (school_year) {
                    let query = `
                    SELECT s.*, u.email, c.name AS classe_name, l.amount as total_due, e.school_year, e.class_id,
                           CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                    FROM students s
                    JOIN users u ON s.user_id = u.id
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = ?
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    LEFT JOIN teachers t ON c.main_teacher_id = t.id
                    WHERE s.id = ?`;
                    const params = [school_year, studentId];
                    const [student] = await connection.query(query, params);

                    if (student.length === 0) {
                        return res.status(404).json({ message: 'Étudiant non trouvé' });
                    }

                    // Si l'élève existe mais n'a pas d'inscription pour cette année
                    if (!student[0].school_year) {
                        // Retourner les infos de base sans classe ni montant
                        const basicQuery = `
                        SELECT s.*, u.email
                        FROM students s
                        JOIN users u ON s.user_id = u.id
                        WHERE s.id = ?`;
                        const [basicStudent] = await connection.query(basicQuery, [studentId]);

                        if (basicStudent.length === 0) {
                            return res.status(404).json({ message: 'Étudiant non trouvé' });
                        }

                        // Mapping explicite du genre
                        if (basicStudent[0]) {
                            if (basicStudent[0].gender === 'M') basicStudent[0].gender_label = 'Masculin';
                            else if (basicStudent[0].gender === 'F') basicStudent[0].gender_label = 'Féminin';
                            else basicStudent[0].gender_label = '';
                        }

                        console.log('API /api/students/:id retourne (sans inscription):', basicStudent[0]);
                        return res.json(basicStudent[0]);
                    }

                    // Mapping explicite du genre
                    if (student[0]) {
                        if (student[0].gender === 'M') student[0].gender_label = 'Masculin';
                        else if (student[0].gender === 'F') student[0].gender_label = 'Féminin';
                        else student[0].gender_label = '';
                    }

                    // Utiliser la fonction utilitaire pour le calcul financier
                    const summary = await getStudentFinancialSummary(connection, studentId, student[0].class_id, school_year);

                    // Log pour déboguer les informations de photo
                    console.log('[DEBUG] Données étudiant récupérées pour ID', studentId, {
                        photo_path: student[0].photo_path,
                        hasPhoto: !!student[0].photo_path
                    });

                    res.json({...student[0], ...summary });
                } else {
                    // Pas d'année scolaire spécifiée, retourner les infos de base
                    let query = `
                    SELECT s.*, u.email, c.name AS classe_name, l.amount as total_due, e.class_id,
                           CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                    FROM students s
                    JOIN users u ON s.user_id = u.id
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    LEFT JOIN teachers t ON c.main_teacher_id = t.id
                    WHERE s.id = ?`;
                    const params = [studentId];
                    const [student] = await connection.query(query, params);

                    if (student.length === 0) {
                        return res.status(404).json({ message: 'Étudiant non trouvé' });
                    }

                    // Utiliser la fonction utilitaire pour le calcul financier (année courante)
                    const schoolYear = getCurrentSchoolYear();
                    const summary = await getStudentFinancialSummary(connection, studentId, student[0].class_id, schoolYear);

                    // Log pour déboguer les informations de photo
                    console.log('[DEBUG] Données étudiant récupérées (sans année) pour ID', studentId, {
                        photo_path: student[0].photo_path,
                        hasPhoto: !!student[0].photo_path
                    });

                    // Mapping explicite du genre
                    if (student[0]) {
                        if (student[0].gender === 'M') student[0].gender_label = 'Masculin';
                        else if (student[0].gender === 'F') student[0].gender_label = 'Féminin';
                        else student[0].gender_label = '';
                    }
                    res.json({...student[0], ...summary });
                }
            } catch (error) {
                if (connection) connection.release();
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        // Créer un nouvel étudiant
        createStudent: async(req, res) => {
            console.log('=== [DEBUG] Début de createStudent ===');
            console.log('=== [DEBUG] Body reçu:', req.body);

            const {
                first_name,
                last_name,
                date_of_birth,
                gender: genderInput,
                nationality,
                birth_place,
                address,
                city,
                phone,
                registration_number,
                email,
                password,
                previous_school,
                previous_class,
                desired_class,
                special_needs,
                additional_info,
                registration_mode = 'onsite',
                parent_first_name,
                parent_last_name,
                parent_phone,
                parent_email,
                parent_contact,
                payment_amount,
                payment_method,
                check_number,
                bank_name,
                issue_date,
                is_assigned = 0
            } = req.body;

            // Mapper les valeurs du genre du frontend vers la base de données
            let gender;
            console.log('=== [DEBUG] Genre reçu du frontend:', genderInput);
            if (genderInput === 'Masculin') {
                gender = 'M';
            } else if (genderInput === 'Féminin') {
                gender = 'F';
            } else if (genderInput === 'Autre') {
                gender = 'Other';
            } else {
                gender = genderInput; // Garder la valeur originale si elle correspond déjà au format de la DB
            }
            console.log('=== [DEBUG] Genre mappé pour la DB:', gender);

            // Log de débogage pour voir les valeurs reçues
            console.log('=== [DEBUG] Valeurs reçues:', {
                first_name,
                last_name,
                date_of_birth,
                gender,
                address,
                city,
                phone,
                registration_number,
                email,
                previous_school,
                previous_class,
                parent_first_name,
                parent_last_name,
                parent_phone,
                parent_email
            });

            // Validation des champs requis
            const missingFields = [];
            if (!first_name) missingFields.push('first_name');
            if (!last_name) missingFields.push('last_name');
            if (!date_of_birth) missingFields.push('date_of_birth');
            if (!gender) missingFields.push('gender');
            if (!address) missingFields.push('address');
            if (!city) missingFields.push('city');
            if (!phone) missingFields.push('phone');
            if (!registration_number) missingFields.push('registration_number');
            // Les emails ne sont plus obligatoires lors de la pré-inscription
            // if (!email) missingFields.push('email');
            if (!previous_school) missingFields.push('previous_school');
            if (!previous_class) missingFields.push('previous_class');
            if (!parent_first_name) missingFields.push('parent_first_name');
            if (!parent_last_name) missingFields.push('parent_last_name');
            if (!parent_phone) missingFields.push('parent_phone');
            // L'email parent n'est plus obligatoire lors de la pré-inscription
            // if (!parent_email) missingFields.push('parent_email');

            if (missingFields.length > 0) {
                console.log('=== [DEBUG] Champs manquants:', missingFields);
                return res.status(400).json({
                    message: 'Tous les champs obligatoires doivent être remplis',
                    missingFields: missingFields
                });
            }

            let connection;
            let student_code = null;
            let parent_code = null;

            try {
                console.log('=== [DEBUG] Connexion à la base de données...');
                connection = await pool.getConnection();
                console.log('=== [DEBUG] Connexion établie');

                // Vérifier si l'email existe déjà dans la table users (seulement si un email est fourni)
                if (email && email.trim() !== '') {
                    const [existingEmail] = await connection.query(
                        'SELECT id FROM users WHERE email = ?', [email]
                    );
                    if (existingEmail.length > 0) {
                        return res.status(400).json({
                            message: 'Cet email est déjà utilisé'
                        });
                    }
                }

                // Vérifier si le matricule existe déjà
                const [existingMatricule] = await connection.query(
                    'SELECT id FROM students WHERE registration_number = ?', [registration_number]
                );
                if (existingMatricule.length > 0) {
                    return res.status(400).json({
                        message: 'Ce matricule est déjà utilisé'
                    });
                }

                // Vérifier si l'email du parent existe déjà dans users (seulement si différent de l'email de l'étudiant et si un email est fourni)
                if (parent_email !== email && parent_email && parent_email.trim() !== '') {
                    const [existingParentEmail] = await connection.query(
                        'SELECT id FROM users WHERE email = ?', [parent_email]
                    );
                    if (existingParentEmail.length > 0) {
                        return res.status(400).json({
                            message: 'Cet email de parent est déjà utilisé'
                        });
                    }
                }

                console.log('=== [DEBUG] Début de la transaction...');
                await connection.beginTransaction();
                console.log('=== [DEBUG] Transaction démarrée');

                // Générer le code élève UNIQUEMENT à la finalisation
                if (registration_mode === 'onsite') {
                    // Génération du code élève pour inscription sur place
                    let isUnique = false;
                    while (!isUnique) {
                        student_code = 'E' + Math.floor(100000 + Math.random() * 900000);
                        const [rows] = await connection.query('SELECT id FROM students WHERE student_code = ?', [student_code]);
                        if (rows.length === 0) {
                            isUnique = true;
                        }
                    }
                    console.log('=== [DEBUG] Code élève généré (onsite):', student_code);
                } else if (registration_mode === 'online') {
                    student_code = null; // Pas de code élève à la pré-inscription
                }

                // Générer le code parent seulement pour les inscriptions sur place
                if (registration_mode === 'onsite') {
                    console.log('=== [DEBUG] Génération du code parent (inscription sur place)...');
                    isUnique = false;
                    while (!isUnique) {
                        parent_code = 'P' + Math.floor(100000 + Math.random() * 900000);
                        const [rows] = await connection.query('SELECT id FROM students WHERE parent_code = ?', [parent_code]);
                        if (rows.length === 0) {
                            isUnique = true;
                        }
                    }
                    console.log('=== [DEBUG] Code parent généré:', parent_code);
                } else {
                    console.log('=== [DEBUG] Code parent non généré (inscription en ligne - sera généré à la finalisation)');
                    parent_code = null;
                }

                // Récupérer les frais d'inscription pour la classe souhaitée
                let total_due = 0;
                if (desired_class) {
                    const [classInfo] = await connection.query('SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [desired_class]);
                    if (classInfo.length > 0) {
                        total_due = is_assigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;
                    }
                }

                // Validation du montant de paiement pour l'inscription
                if (payment_amount && Number(payment_amount) > 0) {
                    if (Number(payment_amount) < total_due) {
                        await connection.rollback();
                        return res.status(400).json({
                            message: `Montant insuffisant. Vous devez payer au minimum ${total_due.toLocaleString('fr-FR')} F CFA (frais d'inscription complets). Montant saisi: ${Number(payment_amount).toLocaleString('fr-FR')} F CFA`
                        });
                    }
                }

                // Hashage du mot de passe pour l'étudiant
                console.log('=== [DEBUG] Hashage des mots de passe...');
                const saltRounds = 10;
                let studentPasswordToHash = password || student_code;
                let parentPasswordToHash = password || parent_code;
                const hashedStudentPassword = await bcrypt.hash(studentPasswordToHash, saltRounds);
                const hashedParentPassword = await bcrypt.hash(parentPasswordToHash, saltRounds);
                console.log('=== [DEBUG] Mots de passe hashés');

                // Pour les pré-inscriptions en ligne, ne pas créer d'utilisateurs (ils seront créés à la finalisation)
                console.log('=== [DEBUG] Pré-inscription en ligne - pas de création d\'utilisateurs');
                let studentUserId = null;
                let parentUserId = null;

                if (registration_mode === 'onsite') {
                    // Créer l'utilisateur élève (seulement pour les inscriptions sur place)
                    console.log('=== [DEBUG] Création de l\'utilisateur étudiant (inscription sur place)...');
                    if (email && email.trim() !== '') {
                        const [userResult] = await connection.query(
                            'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, hashedStudentPassword, 'student']
                        );
                        studentUserId = userResult.insertId;
                        console.log('=== [DEBUG] Utilisateur étudiant créé, ID:', studentUserId);
                    }

                    // Créer l'utilisateur parent (seulement pour les inscriptions sur place)
                    console.log('=== [DEBUG] Création de l\'utilisateur parent (inscription sur place)...');
                    if (parent_email && parent_email.trim() !== '' && parent_email !== email) {
                        const [parentUserResult] = await connection.query(
                            'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [parent_email, hashedParentPassword, 'parent']
                        );
                        parentUserId = parentUserResult.insertId;
                        console.log('=== [DEBUG] Utilisateur parent créé, ID:', parentUserId);
                    } else if (parent_email && parent_email.trim() !== '' && parent_email === email) {
                        // Si l'email du parent est le même que celui de l'étudiant, utiliser le même user_id
                        parentUserId = studentUserId;
                        console.log('=== [DEBUG] Utilisateur parent réutilise l\'ID étudiant:', parentUserId);
                    }
                } else {
                    console.log('=== [DEBUG] Pré-inscription en ligne - utilisateurs créés à la finalisation');
                }

                // Gestion de la photo importée
                let photoPath = null;
                if (req.file) {
                    photoPath = 'uploads/photos/' + req.file.filename;
                }

                // Créer l'étudiant avec les infos parent
                console.log('=== [DEBUG] Création de l\'étudiant...');
                const [studentResult] = await connection.query(
                    `INSERT INTO students (
                    user_id, first_name, last_name, date_of_birth, gender, 
                    nationality, birth_place, address, city, phone, registration_number, previous_school, 
                    previous_class, special_needs, additional_info, registration_mode, 
                    student_code, parent_code, parent_first_name, parent_last_name, 
                    parent_phone, parent_email, parent_contact, photo_path
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
                        studentUserId, first_name, last_name, date_of_birth, gender,
                        nationality || null, birth_place || null, address, city, phone, registration_number, previous_school,
                        previous_class, special_needs, additional_info, registration_mode,
                        student_code, parent_code, parent_first_name, parent_last_name,
                        parent_phone, parent_email, parent_contact, photoPath
                    ]
                );
                const studentId = studentResult.insertId;
                console.log('=== [DEBUG] Étudiant créé, ID:', studentId);

                const enrollmentYear = getCurrentSchoolYear();

                // Inscrire l'étudiant dans la classe souhaitée
                if (desired_class) {
                    const createdBy = req.user ? req.user.id : null;
                    console.log('=== [DEBUG] Création de l\'inscription...');
                    console.log('=== [DEBUG] studentId:', studentId);
                    console.log('=== [DEBUG] desired_class:', desired_class);
                    console.log('=== [DEBUG] createdBy:', createdBy);

                    const [enrollmentResult] = await connection.query(
                        'INSERT INTO enrollments (student_id, class_id, status, enrollment_date, school_year, created_by) VALUES (?, ?, ?, NOW(), ?, ?)', [studentId, desired_class, 'active', enrollmentYear, createdBy]
                    );
                    console.log('=== [DEBUG] Inscription créée, ID:', enrollmentResult.insertId);

                    // Créer automatiquement les soldes des versements pour cet étudiant
                    try {
                        // Utiliser la fonction JavaScript robuste au lieu de la procédure stockée
                        await createStudentInstallmentBalancesManually(studentId, desired_class, enrollmentYear);
                        console.log('=== [DEBUG] Soldes des versements créés automatiquement avec la fonction JavaScript');

                        // CRÉER TOUS LES SOLDES INITIAUX DES VERSEMENTS DÈS L'INSCRIPTION
                        console.log('=== [DEBUG] Création de tous les soldes initiaux des versements...');

                        // Récupérer les versements configurés pour cette classe selon le statut d'affectation
                        const [allInstallments] = await connection.query(
                            `SELECT li.* FROM level_installments li
                         JOIN classes c ON li.level_id = c.level_id
                         WHERE c.id = ? AND li.payment_type = ?
                         ORDER BY li.installment_number`, [desired_class, is_assigned ? 'assigned' : 'non_assigned']
                        );

                        console.log(`[INSCRIPTION] Création des soldes initiaux pour ${allInstallments.length} versements`);

                        for (const installment of allInstallments) {
                            // Créer le solde initial pour chaque versement
                            await connection.query(`
                            INSERT INTO student_installment_balances 
                            (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                            VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                            ON DUPLICATE KEY UPDATE
                            updated_at = NOW()
                        `, [studentId, installment.id, installment.amount, installment.amount, enrollmentYear]);

                            console.log(`[INSCRIPTION] Solde initial créé pour versement ${installment.installment_number}: ${installment.amount} F CFA`);
                        }

                        console.log('=== [DEBUG] Tous les soldes initiaux des versements ont été créés avec succès');

                    } catch (error) {
                        console.error('=== [DEBUG] Erreur lors de la création des soldes des versements:', error);
                        // Ne pas faire échouer l'inscription si la création des versements échoue
                    }
                }

                // Créer l'entrée d'affectation pour l'année scolaire
                const assignmentNote = `Inscription initiale - ${registration_mode === 'onsite' ? 'Sur place' : 'En ligne'}`;
                const assignedBy = req.user ? req.user.id : null;
                console.log('=== [DEBUG] Création de l\'affectation...');
                console.log('=== [DEBUG] studentId:', studentId);
                console.log('=== [DEBUG] assignedBy:', assignedBy);

                const [assignmentResult] = await connection.query(
                    'INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_by, notes) VALUES (?, ?, ?, ?, ?)', [studentId, enrollmentYear, is_assigned, assignedBy, assignmentNote]
                );
                console.log('=== [DEBUG] Affectation créée, ID:', assignmentResult.insertId);

                // Enregistrer le paiement
                if (payment_amount && Number(payment_amount) > 0) {
                    let paymentId = null;

                    if (payment_method === 'check') {
                        // Validation pour les chèques
                        if (!check_number || !bank_name || !issue_date) {
                            await connection.rollback();
                            return res.status(400).json({
                                message: 'Pour un paiement par chèque, le numéro de chèque, la banque et la date d\'émission sont requis.'
                            });
                        }

                        // Enregistrer le chèque dans la table check_payments
                        console.log('=== [DEBUG] Création du paiement par chèque...');
                        const [checkResult] = await connection.query(
                            'INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, status, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())', [studentId, payment_amount, check_number, bank_name, issue_date, 'pending']
                        );
                        console.log('=== [DEBUG] Chèque créé, ID:', checkResult.insertId);
                        paymentId = checkResult.insertId;
                    } else {
                        // Paiement en espèces
                        const createdBy = req.user ? req.user.id : null;
                        console.log('=== [DEBUG] Création du paiement en espèces...');
                        console.log('=== [DEBUG] studentId:', studentId);
                        console.log('=== [DEBUG] createdBy:', createdBy);

                        const paymentResult = await safeInsertPayment(connection, {
                            studentId,
                            amount: payment_amount,
                            schoolYear: enrollmentYear,
                            userId: createdBy,
                            handleSurplus: true
                        });
                        console.log('=== [DEBUG] Paiement créé, ID:', paymentResult.insertId);
                        paymentId = paymentResult.insertId;
                    }

                    // Calculer les frais d'inscription pour cette classe
                    let registrationFee = 0;
                    if (desired_class) {
                        const [classInfo] = await connection.query('SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [desired_class]);
                        if (classInfo.length > 0) {
                            registrationFee = is_assigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;
                        }
                    }

                    // Si le montant payé dépasse les frais d'inscription, le surplus sera géré automatiquement par handlePaymentSurplus
                    if (Number(payment_amount) > registrationFee) {
                        const surplus = Number(payment_amount) - registrationFee;
                        console.log(`[INSCRIPTION] Surplus détecté: ${surplus} F CFA - sera géré automatiquement par handlePaymentSurplus`);
                    } else {
                        // Si le montant payé couvre seulement les frais d'inscription
                        console.log(`[INSCRIPTION] Montant payé couvre seulement les frais d'inscription: ${payment_amount} F CFA`);
                    }
                }


                console.log('=== [DEBUG] Commit de la transaction...');
                await connection.commit();
                console.log('=== [DEBUG] Transaction validée');

                // ENVOI DE MAIL AU PARENT APRÈS INSCRIPTION (seulement pour les inscriptions sur place)
                if (registration_mode === 'onsite' && parent_email && parent_code) {
                    console.log('=== [DEBUG] Envoi du mail au parent (inscription sur place)...');
                    let transporter = nodemailer.createTransport({
                        service: 'gmail',
                        auth: {
                            user: process.env.MAIL_USER || 'gnantihourejosue@gmail.com', // à remplacer par variable d'env
                            pass: process.env.MAIL_PASS || 'ton_mot_de_passe' // à remplacer par variable d'env
                        }
                    });

                    const mailOptions = {
                        from: 'École Le Savoir <' + (process.env.MAIL_USER || 'gnantihourejosue@gmail.com') + '>',
                        to: parent_email,
                        subject: "Inscription de votre enfant - Code Parent",
                        html: `
                        <h2>Bonjour,</h2>
                        <p>Votre enfant <b>${first_name} ${last_name}</b> a été inscrit avec succès à l'école.</p>
                        <p>Votre <b>code parent</b> est : <b>${parent_code}</b></p>
                        <p>Ce code, associé à votre nom de famille (<b>${parent_last_name || last_name}</b>), vous permettra de créer un compte parent et d'accéder à votre espace personnel pour suivre la scolarité de votre enfant.</p>
                        <p>Merci de conserver ce code précieusement.</p>
                        <br>
                        <p>Cordialement,<br>L'équipe administrative</p>
                    `
                    };

                    transporter.sendMail(mailOptions, (error, info) => {
                        if (error) {
                            console.error('Erreur lors de l\'envoi du mail au parent:', error);
                        } else {
                            console.log('Mail envoyé au parent:', info.response);
                        }
                    });
                } else if (registration_mode === 'online') {
                    console.log('=== [DEBUG] Pas d\'envoi de mail (inscription en ligne - mail envoyé à la finalisation)');
                }

                console.log('=== [DEBUG] Envoi de la réponse...');
                res.status(201).json({
                    id: studentResult.insertId,
                    message: 'Inscription effectuée avec succès.',
                    student_code: registration_mode === 'onsite' ? student_code : null,
                    parent_code: registration_mode === 'onsite' ? parent_code : null
                });
                console.log('=== [DEBUG] Réponse envoyée avec succès');
            } catch (error) {
                if (connection) await connection.rollback();
                console.error('Erreur lors de la création de l\'étudiant:', error);
                console.error('Détails de l\'erreur:', {
                    message: error.message,
                    code: error.code,
                    sqlMessage: error.sqlMessage,
                    sqlState: error.sqlState
                });
                res.status(500).json({
                    message: 'Erreur lors de la création de l\'étudiant',
                    details: error.message
                });
            } finally {
                if (connection) connection.release();
            }
        },

        // Mettre à jour un étudiant
        updateStudent: async(req, res) => {
            const {
                first_name,
                last_name,
                date_of_birth,
                gender,
                nationality,
                birth_place,
                address,
                city,
                phone,
                previous_school,
                previous_class,
                special_needs,
                additional_info,
                class_id,
                is_assigned,
                parent_first_name,
                parent_last_name,
                parent_phone,
                parent_email,
                parent_contact
            } = req.body;

            let connection;
            try {
                connection = await pool.getConnection();
                await connection.beginTransaction();

                // Vérifier si l'année scolaire est fermée
                const isClosed = await isSchoolYearClosed(connection);
                if (isClosed) {
                    await connection.rollback();
                    return res.status(403).json({
                        message: 'Impossible de modifier un étudiant car l\'année scolaire est fermée.'
                    });
                }

                // Gérer l'upload de photo
                let photoPath = null;
                if (req.file) {
                    photoPath = 'uploads/photos/' + req.file.filename;
                }

                // Construire la requête SQL avec ou sans photo et informations parentales
                let updateQuery = `UPDATE students SET 
                first_name = ?, last_name = ?, date_of_birth = ?, gender = ?, 
                nationality = ?, birth_place = ?, address = ?, city = ?, phone = ?, 
                previous_school = ?, previous_class = ?, special_needs = ?, 
                additional_info = ?`;

                let queryParams = [first_name, last_name, date_of_birth, gender, nationality, birth_place, address, city, phone, previous_school, previous_class, special_needs, additional_info];

                // Ajouter les champs parentaux s'ils sont fournis (même si vides pour permettre de les vider)
                if (parent_first_name !== undefined && parent_first_name !== null) {
                    updateQuery += ', parent_first_name = ?';
                    queryParams.push(parent_first_name || null);
                }
                if (parent_last_name !== undefined && parent_last_name !== null) {
                    updateQuery += ', parent_last_name = ?';
                    queryParams.push(parent_last_name || null);
                }
                if (parent_phone !== undefined && parent_phone !== null) {
                    updateQuery += ', parent_phone = ?';
                    queryParams.push(parent_phone || null);
                }
                if (parent_email !== undefined && parent_email !== null) {
                    updateQuery += ', parent_email = ?';
                    queryParams.push(parent_email || null);
                }
                if (parent_contact !== undefined && parent_contact !== null) {
                    updateQuery += ', parent_contact = ?';
                    queryParams.push(parent_contact || null);
                }

                if (photoPath) {
                    updateQuery += ', photo_path = ?';
                    queryParams.push(photoPath);
                }

                updateQuery += ' WHERE id = ?';
                queryParams.push(req.params.id);

                await connection.query(updateQuery, queryParams);

                if (class_id) {
                    const studentId = req.params.id;

                    // Désactiver l'inscription active actuelle s'il y en a une
                    await connection.query(
                        `UPDATE enrollments SET status = 'inactive' WHERE student_id = ? AND status = 'active'`, [studentId]
                    );

                    // Vérifier si une inscription pour cette classe existe déjà pour cet étudiant
                    const [existingEnrollment] = await connection.query(
                        `SELECT id FROM enrollments WHERE student_id = ? AND class_id = ?`, [studentId, class_id]
                    );

                    if (existingEnrollment.length > 0) {
                        // Si oui, la réactiver
                        await connection.query(
                            `UPDATE enrollments SET status = 'active', enrollment_date = NOW() WHERE id = ?`, [existingEnrollment[0].id]
                        );
                    } else {
                        // Sinon, en créer une nouvelle
                        await connection.query(
                            `INSERT INTO enrollments (student_id, class_id, status, enrollment_date, created_by) VALUES (?, ?, 'active', NOW(), ?)`, [studentId, class_id, req.user.id]
                        );

                        // Créer automatiquement les soldes des versements pour cet étudiant
                        try {
                            const currentSchoolYear = getCurrentSchoolYear();
                            // Utiliser la fonction JavaScript robuste au lieu de la procédure stockée
                            await createStudentInstallmentBalancesManually(studentId, class_id, currentSchoolYear);
                            console.log('=== [DEBUG] Soldes des versements créés automatiquement avec la fonction JavaScript lors de la mise à jour de l\'étudiant');

                            // CRÉER TOUS LES SOLDES INITIAUX DES VERSEMENTS DÈS LA MISE À JOUR
                            console.log('=== [DEBUG] Création de tous les soldes initiaux des versements...');

                            // Récupérer les versements configurés pour cette classe selon le statut d'affectation
                            const [allInstallments] = await connection.query(
                                `SELECT li.* FROM level_installments li
                                 JOIN classes c ON li.level_id = c.level_id
                                 WHERE c.id = ? AND li.payment_type = ?
                                 ORDER BY li.installment_number`, [class_id, is_assigned ? 'assigned' : 'non_assigned']
                            );

                            console.log(`[MISE À JOUR] Création des soldes initiaux pour ${allInstallments.length} versements`);

                            for (const installment of allInstallments) {
                                // Créer le solde initial pour chaque versement
                                await connection.query(`
                                    INSERT INTO student_installment_balances 
                                    (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                                    VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                                    ON DUPLICATE KEY UPDATE
                                    updated_at = NOW()
                                `, [studentId, installment.id, installment.amount, installment.amount, currentSchoolYear]);

                                console.log(`[MISE À JOUR] Solde initial créé pour versement ${installment.installment_number}: ${installment.amount} F CFA`);
                            }

                            console.log('=== [DEBUG] Tous les soldes initiaux des versements ont été créés avec succès');

                        } catch (error) {
                            console.error('=== [DEBUG] Erreur lors de la création des soldes des versements:', error);
                            // Ne pas faire échouer la mise à jour si la création des versements échoue
                        }
                    }
                }

                // Mettre à jour l'affectation si elle a changé
                if (typeof is_assigned !== 'undefined') {
                    const currentSchoolYear = getCurrentSchoolYear();
                    const assignmentNote = 'Mise à jour via édition de l\'étudiant';
                    await connection.query(
                        'INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_by, notes) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE is_assigned = VALUES(is_assigned), assigned_by = VALUES(assigned_by), notes = VALUES(notes), assigned_date = CURRENT_TIMESTAMP', [req.params.id, currentSchoolYear, is_assigned, req.user.id, assignmentNote]
                    );
                }

                await connection.commit();
                res.json({ message: 'Étudiant mis à jour avec succès' });
            } catch (error) {
                if (connection) await connection.rollback();
                console.error("Erreur lors de la mise à jour de l'étudiant:", error);
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        // Supprimer un étudiant
        deleteStudent: async(req, res) => {
            let connection;
            try {
                connection = await pool.getConnection();
                await connection.beginTransaction();

                // Vérifier si l'année scolaire est fermée
                const isClosed = await isSchoolYearClosed(connection);
                if (isClosed) {
                    await connection.rollback();
                    return res.status(403).json({
                        message: 'Impossible de supprimer un étudiant car l\'année scolaire est fermée.'
                    });
                }

                // Récupérer l'user_id de l'étudiant
                const [student] = await connection.query('SELECT user_id FROM students WHERE id = ?', [req.params.id]);

                if (student.length === 0) {
                    await connection.rollback();
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                // Supprimer les dépendances (absences, paiements, notes, bulletins, etc.)
                await connection.query('DELETE FROM absences WHERE student_id = ?', [req.params.id]);
                await connection.query('DELETE FROM payments WHERE student_id = ?', [req.params.id]);
                await connection.query('DELETE FROM grades WHERE student_id = ?', [req.params.id]);
                await connection.query('DELETE FROM student_discounts WHERE student_id = ?', [req.params.id]);
                await connection.query('DELETE FROM enrollments WHERE student_id = ?', [req.params.id]);

                // Supprimer l'étudiant
                await connection.query('DELETE FROM students WHERE id = ?', [req.params.id]);

                // Supprimer l'utilisateur associé
                await connection.query('DELETE FROM users WHERE id = ?', [student[0].user_id]);

                await connection.commit();
                res.json({ message: 'Étudiant supprimé avec succès' });
            } catch (error) {
                if (connection) await connection.rollback();
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        getStudentGrades: async(req, res) => {
            const studentId = req.params.id;
            console.log(`[getStudentGrades V4] Début - Récupération des notes pour l'étudiant ID: ${studentId}`);
            console.log(`[getStudentGrades V4] Utilisateur connecté - ID: ${req.user.id}, Role: ${req.user.role}`);

            // Vérification de sécurité pour s'assurer qu'un étudiant ne peut voir que ses propres notes
            if (req.user.role === 'student') {
                try {
                    const [studentCheck] = await pool.query('SELECT id, first_name, last_name, user_id FROM students WHERE user_id = ?', [req.user.id]);
                    console.log(`[getStudentGrades V4] Étudiant trouvé pour user_id ${req.user.id}:`, studentCheck);

                    if (!studentCheck.length || studentCheck[0].id !== Number(studentId)) {
                        console.warn(`[getStudentGrades V4] Tentative d'accès non autorisé par user_id: ${req.user.id} pour student_id: ${studentId}`);
                        console.warn(`[getStudentGrades V4] Étudiant autorisé: ${studentCheck[0] && studentCheck[0].id}, Étudiant demandé: ${studentId}`);
                        return res.status(403).json({ message: 'Accès non autorisé.' });
                    }
                } catch (secError) {
                    console.error("[getStudentGrades V4] Erreur lors de la vérification de sécurité:", secError);
                    return res.status(500).json({ message: "Erreur lors de la vérification de l'utilisateur." });
                }
            }

            try {
                // Déterminer l'année scolaire à utiliser
                const selectedSchoolYear = req.query.school_year || getCurrentSchoolYear();
                const selectedSemester = req.query.semester; // Nouveau paramètre pour filtrer par trimestre
                console.log(`[getStudentGrades V4] Récupération des notes pour l'étudiant ${studentId}, année scolaire: ${selectedSchoolYear}, trimestre: ${selectedSemester || 'tous'}`);

                let query = `
                SELECT 
                    g.student_id,
                    g.class_id,
                    c.name as class_name,
                    g.subject_id,
                    s.name as subject_name,
                    s.type as subject_type,
                    g.semester,
                    g.sub_subject_id,
                    fss.name as sub_subject_name,
                    CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne,
                    COUNT(DISTINCT g.student_id) as total_eleves,
                    cs.coefficient as coefficient
                FROM grades g
                JOIN subjects s ON g.subject_id = s.id
                JOIN classes c ON g.class_id = c.id
                LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                WHERE g.is_published = 1 AND g.student_id = ? AND g.school_year = ?
            `;
                const params = [studentId, selectedSchoolYear];

                // Ajouter le filtre par trimestre si spécifié
                if (selectedSemester) {
                    query += ' AND g.semester = ?';
                    params.push(selectedSemester);
                    console.log(`[getStudentGrades V4] Filtrage par trimestre: ${selectedSemester}`);
                }

                query += ' GROUP BY g.class_id, g.subject_id, g.semester, g.sub_subject_id ORDER BY g.semester, s.name, fss.name';

                console.log(`[getStudentGrades V4] Requête SQL:`, query);
                console.log(`[getStudentGrades V4] Paramètres:`, params);

                const [grades] = await pool.query(query, params);
                console.log(`[getStudentGrades V4] Nombre de notes trouvées: ${grades.length}`);
                console.log(`[getStudentGrades V4] Notes trouvées:`, grades);

                if (grades.length === 0) {
                    console.log(`[getStudentGrades V4] Aucune note publiée trouvée pour l'étudiant ${studentId} en ${selectedSchoolYear}`);

                    // Vérifier s'il y a des notes non publiées
                    const [unpublishedGrades] = await pool.query(`
                    SELECT COUNT(*) as count FROM grades WHERE student_id = ? AND is_published = 0 AND school_year = ?
                `, [studentId, selectedSchoolYear]);
                    console.log(`[getStudentGrades V4] Notes non publiées pour l'étudiant ${studentId} en ${selectedSchoolYear}:`, unpublishedGrades[0].count);

                    return res.json([]);
                }

                // Récupérer les notes détaillées pour chaque matière
                const gradesWithDetails = [];
                for (const grade of grades) {
                    console.log(`[getStudentGrades V4] Traitement de la matière: ${grade.subject_name}, trimestre: ${grade.semester}`);

                    const [notes] = await pool.query(`
                    SELECT 
                        g.id,
                        g.grade,
                        g.created_at as date,
                        g.sub_subject_id,
                        fss.name as sub_subject_name
                    FROM grades g
                    LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                    WHERE g.student_id = ? 
                    AND g.class_id = ? 
                    AND g.subject_id = ? 
                    AND g.semester = ?
                    AND g.school_year = ?
                    AND g.is_published = 1
                    ORDER BY g.created_at
                `, [studentId, grade.class_id, grade.subject_id, grade.semester, selectedSchoolYear]);

                    console.log(`[getStudentGrades V4] Notes détaillées pour ${grade.subject_name}:`, notes.length, 'notes');

                    // Récupérer le coefficient depuis class_subjects (une seule fois par matière)
                    let coefficient = 1;
                    try {
                        const [coefRows] = await pool.query(
                            'SELECT coefficient FROM class_subjects WHERE class_id = ? AND subject_id = ? LIMIT 1', [grade.class_id, grade.subject_id]
                        );
                        if (coefRows.length > 0) {
                            coefficient = coefRows[0].coefficient;
                        }
                    } catch (e) {
                        coefficient = 1;
                    }

                    // Récupérer le professeur principal via schedules
                    let teacher_name = '';

                    // Vérifier si c'est la matière Conduite
                    const isConduiteSubject = grade.subject_name && grade.subject_name.toLowerCase() === 'conduite';

                    if (isConduiteSubject) {
                        // Pour la matière Conduite, récupérer l'utilisateur qui a créé la note
                        const [userRows] = await pool.query(`
                        SELECT u.first_name, u.last_name, u.role
                        FROM grades g
                        JOIN users u ON g.created_by = u.id
                        WHERE g.student_id = ? 
                        AND g.class_id = ? 
                        AND g.subject_id = ? 
                        AND g.semester = ?
                        AND g.school_year = ?
                        AND g.is_published = 1
                        LIMIT 1
                    `, [studentId, grade.class_id, grade.subject_id, grade.semester, selectedSchoolYear]);

                        if (userRows.length > 0) {
                            const user = userRows[0];
                            const roleLabel = user.role === 'admin' ? 'Administrateur' :
                                user.role === 'secretary' ? 'Secrétaire' :
                                user.role === 'éducateur' ? 'Éducateur' :
                                user.role === 'teacher' ? 'Professeur' :
                                user.role === 'directeur_etudes' ? 'Directeur des études' :
                                user.role === 'directeur_general' ? 'Directeur général' :
                                user.role;
                            teacher_name = `${user.last_name || ''} ${user.first_name || ''} (${roleLabel})`.trim();
                        } else {
                            teacher_name = 'Éducateur (Conduite)';
                        }
                    } else {
                        // Pour les autres matières, récupérer le professeur via schedules
                        const [teacherRows] = await pool.query(`
                        SELECT t.first_name, t.last_name
                        FROM schedules s
                        JOIN teachers t ON s.teacher_id = t.id
                        WHERE s.class_id = ? AND s.subject_id = ? AND s.school_year = ?
                        LIMIT 1
                    `, [grade.class_id, grade.subject_id, selectedSchoolYear]);

                        if (teacherRows.length > 0) {
                            teacher_name = `${teacherRows[0].last_name || ''} ${teacherRows[0].first_name || ''}`.trim();
                        }
                    }

                    // Récupérer tous les élèves de la classe (même ceux sans notes)
                    const [allStudentsInClass] = await pool.query(`
                    SELECT DISTINCT e.student_id, s.first_name, s.last_name
                    FROM enrollments e
                    JOIN students s ON e.student_id = s.id
                    WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
                    ORDER BY s.first_name, s.last_name
                `, [grade.class_id, selectedSchoolYear]);

                    // Calculer les moyennes pour cette matière pour tous les élèves qui ont des notes
                    const [studentsWithGrades] = await pool.query(`
                    SELECT 
                        g.student_id,
                        CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne
                    FROM grades g
                    LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                    WHERE g.class_id = ? 
                    AND g.subject_id = ? 
                    AND g.semester = ?
                    AND g.school_year = ?
                    AND g.is_published = 1
                    GROUP BY g.student_id
                    ORDER BY moyenne DESC
                `, [grade.class_id, grade.subject_id, grade.semester, selectedSchoolYear]);

                    // Créer un tableau complet avec tous les élèves et leurs moyennes
                    const allStudentsWithAverages = allStudentsInClass.map(student => {
                        const studentWithGrade = studentsWithGrades.find(s => s.student_id === student.student_id);
                        return {
                            student_id: student.student_id,
                            first_name: student.first_name,
                            last_name: student.last_name,
                            moyenne: studentWithGrade ? studentWithGrade.moyenne : null
                        };
                    });

                    // Trier par moyenne (les élèves sans notes sont en dernier)
                    allStudentsWithAverages.sort((a, b) => {
                        if (a.moyenne === null && b.moyenne === null) return 0;
                        if (a.moyenne === null) return 1; // Les élèves sans notes en dernier
                        if (b.moyenne === null) return -1;
                        return b.moyenne - a.moyenne; // Tri décroissant par moyenne
                    });

                    const rang = allStudentsWithAverages.findIndex(s => s.student_id === Number(studentId)) + 1;

                    // Vérifier si c'est le français avec des sous-matières
                    const isFrench = grade.subject_name && (
                        grade.subject_name.toLowerCase().includes('français') ||
                        grade.subject_name.toLowerCase().includes('francais')
                    );

                    if (isFrench && grade.sub_subject_id) {
                        // C'est une sous-matière française
                        console.log(`[getStudentGrades V4] Traitement sous-matière française: ${grade.sub_subject_name}`);

                        gradesWithDetails.push({
                            ...grade,
                            subject_name: grade.sub_subject_name, // Utiliser le nom de la sous-matière
                            moyenne: grade.moyenne,
                            coefficient: 1, // Coefficient de 1 pour chaque sous-matière
                            notes: notes,
                            rang: rang,
                            total_eleves: allStudentsInClass.length,
                            teacher_name,
                            is_sub_subject: true,
                            parent_subject: grade.subject_name
                        });
                    } else if (isFrench && !grade.sub_subject_id) {
                        // C'est la matière française principale (sans sous-matière)
                        console.log(`[getStudentGrades V4] Traitement matière française principale: ${grade.subject_name}`);

                        gradesWithDetails.push({
                            ...grade,
                            subject_name: grade.subject_name,
                            moyenne: grade.moyenne,
                            coefficient: coefficient,
                            notes: notes,
                            rang: rang,
                            total_eleves: allStudentsInClass.length,
                            teacher_name,
                            is_sub_subject: false
                        });
                    } else {
                        // Matière normale (sans sous-matières)
                        gradesWithDetails.push({
                            ...grade,
                            moyenne: parseFloat(grade.moyenne) || 0,
                            coefficient,
                            notes: notes,
                            rang: rang,
                            total_eleves: allStudentsInClass.length,
                            teacher_name,
                            is_sub_subject: false
                        });
                    }
                }

                console.log(`[getStudentGrades V4] Notes avec détails:`, gradesWithDetails);
                console.log('Notes envoyées au frontend:', gradesWithDetails);
                res.json(gradesWithDetails);

            } catch (error) {
                console.error("[getStudentGrades V4] ERREUR:", error);
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des notes." });
            }
        },

        // Obtenir toutes les notes individuelles d'un étudiant (publiées et non publiées)
        getAllStudentGrades: async(req, res) => {
            try {
                const studentId = req.params.id;
                const selectedSchoolYear = req.query.school_year || getCurrentSchoolYear();

                console.log(`[getAllStudentGrades] Récupération de toutes les notes pour l'étudiant ${studentId}, année scolaire: ${selectedSchoolYear}`);

                // Vérifier d'abord si l'étudiant existe
                const [studentCheck] = await pool.query('SELECT id, first_name, last_name FROM students WHERE id = ?', [studentId]);
                if (studentCheck.length === 0) {
                    console.log(`[getAllStudentGrades] Étudiant ${studentId} non trouvé`);
                    return res.status(404).json({
                        message: `L'étudiant avec l'ID ${studentId} n'existe pas.`,
                        error: 'STUDENT_NOT_FOUND'
                    });
                }

                // Vérifier si l'année scolaire existe dans les notes
                const [yearCheck] = await pool.query('SELECT DISTINCT school_year FROM grades WHERE school_year = ?', [selectedSchoolYear]);
                if (yearCheck.length === 0) {
                    console.log(`[getAllStudentGrades] Aucune note trouvée pour l'année scolaire ${selectedSchoolYear}`);
                    return res.status(404).json({
                        message: `Aucune note trouvée pour l'année scolaire ${selectedSchoolYear}.`,
                        error: 'SCHOOL_YEAR_NOT_FOUND',
                        available_years: await getAvailableSchoolYears()
                    });
                }

                // Récupérer toutes les notes individuelles (publiées et non publiées)
                const query = `
                    SELECT 
                        g.id,
                        g.student_id,
                        g.class_id,
                        g.subject_id,
                        s.name as subject_name,
                        s.type as subject_type,
                        g.grade,
                        g.semester,
                        g.academic_year,
                        g.coefficient,
                        g.created_at,
                        g.is_published,
                        g.sub_subject_id,
                        fss.name as sub_subject_name,
                        t.first_name as teacher_first_name,
                        t.last_name as teacher_last_name,
                        cs.coefficient as class_subject_coefficient
                    FROM grades g
                    JOIN subjects s ON g.subject_id = s.id
                    LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                    LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                    LEFT JOIN schedules sch ON g.class_id = sch.class_id AND g.subject_id = sch.subject_id AND g.school_year = sch.school_year
                    LEFT JOIN teachers t ON sch.teacher_id = t.id
                    WHERE g.student_id = ? AND g.school_year = ?
                    ORDER BY g.semester, s.name, fss.name, g.created_at
                `;

                const [grades] = await pool.query(query, [studentId, selectedSchoolYear]);

                // Add teacher_name to each grade object and ensure coefficient is correct
                const gradesWithTeacherNames = grades.map(grade => ({
                    ...grade,
                    teacher_name: grade.teacher_first_name && grade.teacher_last_name ?
                        `${grade.teacher_last_name} ${grade.teacher_first_name}`.trim() : 'Non assigné',
                    // Utiliser le coefficient de la classe si disponible, sinon celui de la note
                    coefficient: grade.class_subject_coefficient || grade.coefficient || 1
                }));

                console.log(`[getAllStudentGrades] Nombre de notes trouvées: ${gradesWithTeacherNames.length}`);
                console.log(`[getAllStudentGrades] Notes trouvées:`, gradesWithTeacherNames);

                res.json(gradesWithTeacherNames);
            } catch (error) {
                console.error('[getAllStudentGrades] Erreur:', error);
                res.status(500).json({
                    message: "Une erreur s'est produite lors de la récupération des notes individuelles.",
                    error: 'INTERNAL_SERVER_ERROR',
                    details: process.env.NODE_ENV === 'development' ? error.message : undefined
                });
            }
        },

        // Obtenir les paiements d'un étudiant
        getStudentPayments: async(req, res) => {
            try {
                let query = `SELECT * FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid')`;
                const params = [req.params.id];
                if (req.query.school_year) {
                    query += ' AND school_year = ?';
                    params.push(req.query.school_year);
                }
                query += ' ORDER BY payment_date DESC';
                const [payments] = await pool.query(query, params);
                res.json(payments);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir les classes d'un étudiant
        getStudentClasses: async(req, res) => {
            try {
                let query = `
                SELECT c.* 
                FROM classes c 
                JOIN enrollments e ON c.id = e.class_id 
                WHERE e.student_id = ? AND e.status = 'active'
            `;
                const params = [req.params.id];
                if (req.query.school_year) {
                    query += ' AND e.school_year = ?';
                    params.push(req.query.school_year);
                }
                const [classes] = await pool.query(query, params);
                res.json(classes);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        getOnlineRegistrations: async(req, res) => {
            try {
                const [registrations] = await pool.query(`
                SELECT id, first_name, last_name, email, registration_number, created_at 
                FROM students 
                WHERE registration_mode = 'online' 
                ORDER BY created_at DESC
            `);
                res.json(registrations);
            } catch (error) {
                console.error('Erreur lors de la récupération des inscriptions en ligne:', error);
                res.status(500).json({ message: error.message });
            }
        },

        finalizeRegistration: async(req, res) => {
            const { id } = req.params;
            const { class_id, payment_amount, student_email, parent_email } = req.body;

            if (!class_id || payment_amount === undefined) {
                return res.status(400).json({ message: 'L\'ID de la classe et le montant du paiement sont requis.' });
            }

            // Validation des emails lors de la finalisation
            if (!student_email || student_email.trim() === '') {
                return res.status(400).json({ message: 'L\'email de l\'étudiant est requis pour la finalisation.' });
            }

            if (!parent_email || parent_email.trim() === '') {
                return res.status(400).json({ message: 'L\'email du parent est requis pour la finalisation.' });
            }

            // Validation du montant de paiement pour la finalisation
            if (payment_amount === undefined || Number(payment_amount) <= 0) {
                return res.status(400).json({ message: 'Le montant du paiement est requis et doit être supérieur à 0.' });
            }

            let connection;
            try {
                connection = await pool.getConnection();
                await connection.beginTransaction();

                const currentSchoolYear = getCurrentSchoolYear();

                // Désactiver les inscriptions actives des années précédentes
                await connection.query(
                    'UPDATE enrollments SET status = "inactive" WHERE student_id = ? AND status = "active" AND (school_year IS NULL OR school_year != ?)', [id, currentSchoolYear]
                );

                // 1. Récupérer les informations de l'étudiant avant mise à jour
                const [studentInfo] = await connection.query(
                    'SELECT first_name, last_name, nationality, birth_place, parent_first_name, parent_last_name, parent_email, user_id FROM students WHERE id = ?', [id]
                );

                if (studentInfo.length === 0) {
                    throw new Error('Étudiant non trouvé');
                }

                const student = studentInfo[0];

                // Validation du montant de paiement par rapport aux frais d'inscription
                const isAssigned = req.body.is_assigned !== undefined ? req.body.is_assigned : 0;
                let total_due = 0;

                if (class_id) {
                    const [classInfo] = await connection.query('SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]);
                    if (classInfo.length > 0) {
                        total_due = isAssigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;
                    }
                }

                if (Number(payment_amount) < total_due) {
                    return res.status(400).json({
                        message: `Montant insuffisant. Vous devez payer au minimum ${total_due.toLocaleString('fr-FR')} F CFA (frais d'inscription complets). Montant saisi: ${Number(payment_amount).toLocaleString('fr-FR')} F CFA`
                    });
                }

                // Vérifier si les emails existent déjà
                const [existingStudentEmail] = await connection.query(
                    'SELECT id FROM users WHERE email = ?', [student_email]
                );
                if (existingStudentEmail.length > 0) {
                    return res.status(400).json({
                        message: 'Cet email étudiant est déjà utilisé'
                    });
                }

                const [existingParentEmail] = await connection.query(
                    'SELECT id FROM users WHERE email = ?', [parent_email]
                );
                if (existingParentEmail.length > 0) {
                    return res.status(400).json({
                        message: 'Cet email parent est déjà utilisé'
                    });
                }

                // 1. Générer les codes élève et parent UNIQUEMENT à la finalisation
                let isUnique = false;
                let student_code = null;
                while (!isUnique) {
                    student_code = 'E' + Math.floor(100000 + Math.random() * 900000);
                    const [rows] = await connection.query('SELECT id FROM students WHERE student_code = ?', [student_code]);
                    if (rows.length === 0) {
                        isUnique = true;
                    }
                }
                isUnique = false;
                let parent_code = null;
                while (!isUnique) {
                    parent_code = 'P' + Math.floor(100000 + Math.random() * 900000);
                    const [rows] = await connection.query('SELECT id FROM students WHERE parent_code = ?', [parent_code]);
                    if (rows.length === 0) {
                        isUnique = true;
                    }
                }

                // 2. Créer les utilisateurs avec les emails fournis
                const saltRounds = 10;
                const hashedStudentPassword = await bcrypt.hash(student_code, saltRounds);
                const hashedParentPassword = await bcrypt.hash(parent_code, saltRounds);

                // Créer l'utilisateur étudiant
                const [studentUserResult] = await connection.query(
                    'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [student_email, hashedStudentPassword, 'student']
                );
                const studentUserId = studentUserResult.insertId;

                // Créer l'utilisateur parent
                let parentUserId = null;
                if (parent_email !== student_email) {
                    const [parentUserResult] = await connection.query(
                        'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [parent_email, hashedParentPassword, 'parent']
                    );
                    parentUserId = parentUserResult.insertId;
                } else {
                    // Si l'email du parent est le même que celui de l'étudiant, utiliser le même user_id
                    parentUserId = studentUserId;
                }

                // 3. Mettre à jour l'étudiant avec les codes générés et les user_id
                await connection.query(
                    `UPDATE students 
                 SET registration_mode = 'finalized', student_code = ?, parent_code = ?, user_id = ?, parent_email = ?
                 ${req.body.parent_first_name ? ', parent_first_name = ?' : ''}
                 ${req.body.parent_last_name ? ', parent_last_name = ?' : ''}
                 ${req.body.parent_phone ? ', parent_phone = ?' : ''}
                 ${req.body.parent_contact ? ', parent_contact = ?' : ''}
                 ${req.body.nationality ? ', nationality = ?' : ''}
                 ${req.body.birth_place ? ', birth_place = ?' : ''}
                 WHERE id = ?`, [
                        student_code, parent_code, studentUserId, parent_email,
                        ...(req.body.parent_first_name ? [req.body.parent_first_name] : []),
                        ...(req.body.parent_last_name ? [req.body.parent_last_name] : []),
                        ...(req.body.parent_phone ? [req.body.parent_phone] : []),
                        ...(req.body.parent_contact ? [req.body.parent_contact] : []),
                        ...(req.body.nationality ? [req.body.nationality] : []),
                        ...(req.body.birth_place ? [req.body.birth_place] : []),
                        id
                    ]
                );

                // 3. Inscrire l'étudiant dans la classe pour l'année courante
                console.log('=== [DEBUG] Finalisation - Création de l\'inscription...');
                console.log('=== [DEBUG] studentId:', id);
                console.log('=== [DEBUG] class_id:', class_id);
                console.log('=== [DEBUG] created_by:', req.user.id);

                const [enrollmentResult] = await connection.query(
                    'INSERT INTO enrollments (student_id, class_id, status, enrollment_date, school_year, created_by) VALUES (?, ?, ?, NOW(), ?, ?)', [id, class_id, 'active', currentSchoolYear, req.user.id]
                );
                console.log('=== [DEBUG] Inscription finalisée, ID:', enrollmentResult.insertId);

                // Créer automatiquement les soldes des versements pour cet étudiant
                try {
                    // Utiliser la fonction JavaScript robuste au lieu de la procédure stockée
                    await createStudentInstallmentBalancesManually(id, class_id, currentSchoolYear);
                    console.log('=== [DEBUG] Soldes des versements créés automatiquement avec la fonction JavaScript lors de la finalisation');

                    // CRÉER TOUS LES SOLDES INITIAUX DES VERSEMENTS DÈS LA FINALISATION
                    console.log('=== [DEBUG] Création de tous les soldes initiaux des versements...');

                    // Récupérer les versements configurés pour cette classe selon le statut d'affectation
                    const [allInstallments] = await connection.query(
                        `SELECT li.* FROM level_installments li
                         JOIN classes c ON li.level_id = c.level_id
                         WHERE c.id = ? AND li.payment_type = ?
                         ORDER BY li.installment_number`, [class_id, isAssigned ? 'assigned' : 'non_assigned']
                    );

                    console.log(`[FINALISATION] Création des soldes initiaux pour ${allInstallments.length} versements`);

                    for (const installment of allInstallments) {
                        // Créer le solde initial pour chaque versement
                        await connection.query(`
                            INSERT INTO student_installment_balances 
                            (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                            VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                            ON DUPLICATE KEY UPDATE
                            updated_at = NOW()
                        `, [id, installment.id, installment.amount, installment.amount, currentSchoolYear]);

                        console.log(`[FINALISATION] Solde initial créé pour versement ${installment.installment_number}: ${installment.amount} F CFA`);
                    }

                    console.log('=== [DEBUG] Tous les soldes initiaux des versements ont été créés avec succès');

                } catch (error) {
                    console.error('=== [DEBUG] Erreur lors de la création des soldes des versements:', error);
                    // Ne pas faire échouer l'inscription si la création des versements échoue
                }

                // 3bis. Créer ou mettre à jour l'entrée d'affectation pour l'année scolaire
                const assignmentNote = 'Finalisation d\'inscription en ligne';
                await connection.query(
                    'INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_by, notes) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE is_assigned = VALUES(is_assigned), assigned_by = VALUES(assigned_by), notes = VALUES(notes), assigned_date = CURRENT_TIMESTAMP', [id, currentSchoolYear, req.body.is_assigned !== undefined ? req.body.is_assigned : 0, req.user.id, assignmentNote]
                );

                // 4. Enregistrer le paiement pour l'année courante
                console.log('=== [DEBUG] Finalisation - Création du paiement...');
                console.log('=== [DEBUG] studentId:', id);
                console.log('=== [DEBUG] created_by:', req.user.id);

                const paymentResult = await safeInsertPayment(connection, {
                    studentId: id,
                    amount: payment_amount,
                    schoolYear: currentSchoolYear,
                    classId: class_id,
                    userId: req.user.id,
                    handleSurplus: true
                });
                console.log('=== [DEBUG] Paiement finalisé, ID:', paymentResult.insertId);

                // Calculer les frais d'inscription pour cette classe
                let registrationFee = 0;
                if (class_id) {
                    const [classInfo] = await connection.query('SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]);
                    if (classInfo.length > 0) {
                        registrationFee = isAssigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;
                    }
                }

                // Si le montant payé dépasse les frais d'inscription, le surplus sera géré automatiquement par handlePaymentSurplus
                if (Number(payment_amount) > registrationFee) {
                    const surplus = Number(payment_amount) - registrationFee;
                    console.log(`[FINALISATION] Surplus détecté: ${surplus} F CFA - sera géré automatiquement par handlePaymentSurplus`);
                } else {
                    // Si le montant payé couvre seulement les frais d'inscription
                    console.log(`[FINALISATION] Montant payé couvre seulement les frais d'inscription: ${payment_amount} F CFA`);
                }

                // 5. Envoyer l'email au parent avec le code parent
                if (student.parent_email) {
                    console.log('=== [DEBUG] Envoi du mail au parent lors de la finalisation...');
                    let transporter = nodemailer.createTransport({
                        service: 'gmail',
                        auth: {
                            user: process.env.MAIL_USER || 'gnantihourejosue@gmail.com',
                            pass: process.env.MAIL_PASS || 'ton_mot_de_passe'
                        }
                    });

                    const mailOptions = {
                        from: 'École Le Savoir <' + (process.env.MAIL_USER || 'gnantihourejosue@gmail.com') + '>',
                        to: student.parent_email,
                        subject: "Finalisation de l'inscription - Code Parent",
                        html: `
                        <h2>Bonjour,</h2>
                        <p>L'inscription de votre enfant <b>${student.first_name} ${student.last_name}</b> a été finalisée avec succès.</p>
                        <p>Votre <b>code parent</b> est : <b>${parent_code}</b></p>
                        <p>Ce code, associé à votre nom de famille (<b>${student.parent_last_name || student.last_name}</b>), vous permettra de créer un compte parent et d'accéder à votre espace personnel pour suivre la scolarité de votre enfant.</p>
                        <p>Merci de conserver ce code précieusement.</p>
                        <br>
                        <p>Cordialement,<br>L'équipe administrative</p>
                    `
                    };

                    transporter.sendMail(mailOptions, (error, info) => {
                        if (error) {
                            console.error('Erreur lors de l\'envoi du mail au parent:', error);
                        } else {
                            console.log('Mail envoyé au parent lors de la finalisation:', info.response);
                        }
                    });
                }

                // 6. Récupérer la situation financière de l'élève (montant classe, réductions, paiements, reste à payer)
                const summary = await getStudentFinancialSummary(connection, id, class_id, currentSchoolYear, req.body.is_assigned !== undefined ? req.body.is_assigned : 0);

                // 7. Récupérer les données mises à jour de l'étudiant pour le reçu
                const [updatedStudent] = await connection.query(
                    `SELECT s.*, c.name as classe, l.amount, l.amount_non_assigned, sa.is_assigned
                     FROM students s
                     LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = ?
                     LEFT JOIN classes c ON e.class_id = c.id
                     LEFT JOIN levels l ON c.level_id = l.id
                     LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = ?
                     WHERE s.id = ?`, [currentSchoolYear, currentSchoolYear, id]
                );

                await connection.commit();
                res.status(200).json({
                    message: 'Inscription finalisée avec succès.',
                    student_code,
                    parent_code,
                    ...summary,
                    payment_amount,
                    // Inclure les données mises à jour pour le reçu
                    updatedStudentData: updatedStudent[0],
                    parent_email: parent_email,
                    student_email: student_email
                });

            } catch (error) {
                if (connection) await connection.rollback();
                console.error('Erreur lors de la finalisation de l\'inscription:', error);
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        getStudentDetails: async(req, res) => {
            const { id } = req.params;
            let connection;

            try {
                connection = await pool.getConnection();

                // 1. Get student's main info
                let studentInfoQuery = `
                SELECT 
                    s.*,
                    u.email,
                    c.name as classe_name,
                    l.amount,
                    l.amount_non_assigned
                FROM students s
                LEFT JOIN users u ON s.user_id = u.id
                LEFT JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE s.id = ?`;
                const studentInfoParams = [id];
                // Correction : si aucune année scolaire n'est précisée, utiliser l'année courante
                const schoolYear = req.query.school_year || require('../config/schoolYear').getCurrentSchoolYear();
                if (schoolYear) {
                    studentInfoQuery += ' AND e.school_year = ?';
                    studentInfoParams.push(schoolYear);
                }
                const [studentInfo] = await connection.query(studentInfoQuery, studentInfoParams);

                if (studentInfo.length === 0) {
                    return res.status(404).json({ message: "Étudiant non trouvé" });
                }

                // 2. Get payment history
                let paymentsQuery = `SELECT * FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid')`;
                const paymentsParams = [id];
                if (schoolYear) {
                    paymentsQuery += ' AND school_year = ?';
                    paymentsParams.push(schoolYear);
                }
                paymentsQuery += ' ORDER BY payment_date DESC';
                const [payments] = await connection.query(paymentsQuery, paymentsParams);

                const student = studentInfo[0];
                student.payments = payments;
                student.total_paid = payments.reduce((acc, p) => acc + Number(p.amount), 0);
                // Correction : calcul du montant de scolarité selon le statut 'affecté' ou 'non affecté'
                if (student) {
                    student.class_amount = student.is_assigned ? Number(student.amount) : Number(student.amount_non_assigned);
                    student.total_due = student.class_amount;
                    // Récupérer le total des réductions actives et approuvées pour l'année scolaire
                    const [discounts] = await connection.query(
                        `SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                         FROM student_discounts sd
                         JOIN discount_types dt ON sd.discount_type_id = dt.id
                         WHERE sd.student_id = ? AND sd.is_active = 1 AND sd.approved_by IS NOT NULL AND (sd.school_year IS NULL OR sd.school_year = ?)`, [student.id, schoolYear]
                    );

                    let total_discount = 0;
                    discounts.forEach(discount => {
                        // TOUJOURS utiliser le montant saisi, peu importe le type de réduction
                        total_discount += Number(discount.amount) || 0;
                    });
                    total_discount = Math.round(total_discount * 100) / 100;
                    student.total_discount = total_discount;
                    // Calculer le total payé incluant les réductions
                    student.total_paid_including_discounts = student.total_paid + student.total_discount;
                    student.reste_a_payer = Math.max(0, student.class_amount - student.total_discount - student.total_paid);
                }

                res.json(student);

            } catch (error) {
                console.error("Erreur lors de la récupération des détails de l'étudiant:", error);
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        // Obtenir l'emploi du temps de l'étudiant
        getStudentSchedule: async(req, res) => {
            const studentId = req.params.id;
            const { school_year } = req.query;
            const selectedSchoolYear = school_year || getCurrentSchoolYear();

            console.log(`[getStudentSchedule] Récupération de l'emploi du temps pour l'étudiant ID: ${studentId}, année scolaire: ${selectedSchoolYear}`);

            // Vérification de sécurité pour s'assurer qu'un étudiant ne peut voir que son propre emploi du temps
            if (req.user.role === 'student') {
                try {
                    const [studentCheck] = await pool.query('SELECT id, user_id FROM students WHERE user_id = ?', [req.user.id]);
                    console.log(`[getStudentSchedule] Étudiant trouvé pour user_id ${req.user.id}:`, studentCheck);

                    if (!studentCheck.length || studentCheck[0].id !== Number(studentId)) {
                        console.warn(`[getStudentSchedule] Tentative d'accès non autorisé par user_id: ${req.user.id} pour student_id: ${studentId}`);
                        return res.status(403).json({ message: 'Accès non autorisé.' });
                    }
                } catch (secError) {
                    console.error("[getStudentSchedule] Erreur lors de la vérification de sécurité:", secError);
                    return res.status(500).json({ message: "Erreur lors de la vérification de l'utilisateur." });
                }
            }

            try {
                // Récupérer la classe de l'étudiant pour l'année scolaire spécifiée
                const [enrollment] = await pool.query(`
                SELECT c.id as class_id, c.name as class_name
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                WHERE e.student_id = ? AND e.status = 'active' AND e.school_year = ?
            `, [studentId, selectedSchoolYear]);

                if (enrollment.length === 0) {
                    console.log(`[getStudentSchedule] Aucune classe active trouvée pour l'étudiant ${studentId} en ${selectedSchoolYear}`);
                    return res.json({
                        class_name: 'Aucune classe',
                        schedule: [],
                        school_year: selectedSchoolYear,
                        message: `Vous n'êtes inscrit dans aucune classe active pour l'année scolaire ${selectedSchoolYear}.`
                    });
                }

                const classId = enrollment[0].class_id;
                const className = enrollment[0].class_name;

                console.log(`[getStudentSchedule] Classe trouvée: ${className} (ID: ${classId}) pour l'année ${selectedSchoolYear}`);

                // Récupérer l'emploi du temps de la classe pour l'année scolaire spécifiée
                const [schedule] = await pool.query(`
                SELECT 
                    s.id, s.day_of_week, s.start_time, s.end_time,
                    s.subject_id, s.teacher_id,
                    sub.name as subject_name, 
                    t.first_name as teacher_first_name, 
                    t.last_name as teacher_last_name,
                    r.name as room_name
                FROM schedules s
                JOIN subjects sub ON s.subject_id = sub.id
                JOIN teachers t ON s.teacher_id = t.id
                LEFT JOIN rooms r ON s.room_id = r.id
                WHERE s.class_id = ? AND s.school_year = ?
                ORDER BY s.day_of_week, s.start_time
            `, [classId, selectedSchoolYear]);

                console.log(`[getStudentSchedule] Emploi du temps trouvé pour la classe ${className} en ${selectedSchoolYear}:`, schedule.length, 'cours');
                console.log(`[getStudentSchedule] Données brutes:`, schedule);

                res.json({
                    class_name: className,
                    schedule: schedule,
                    school_year: selectedSchoolYear
                });

            } catch (error) {
                console.error("[getStudentSchedule] ERREUR:", error);
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération de l'emploi du temps." });
            }
        },

        // Récupérer toutes les infos de l'étudiant connecté
        getMyDetails: async(req, res) => {
            try {
                // 1. Récupérer l'élève connecté via user_id
                const [students] = await pool.query(
                    `SELECT * FROM students WHERE user_id = ?`, [req.user.id]
                );
                if (students.length === 0) {
                    return res.status(404).json({ message: "Étudiant non trouvé" });
                }
                const student = students[0];

                // Déterminer l'année scolaire à utiliser
                const selectedSchoolYear = req.query.school_year || getCurrentSchoolYear();

                // 2. Initialiser les champs d'inscription à null par défaut
                student.class_id = null;
                student.class_name = null;
                student.school_year = null;
                student.total_due = null;
                student.has_enrollment = false;

                // 3. Récupérer l'inscription pour l'année scolaire sélectionnée (même inactive)
                const [enrollments] = await pool.query(
                    `SELECT * FROM enrollments WHERE student_id = ? AND school_year = ? LIMIT 1`, [student.id, selectedSchoolYear]
                );

                // Si pas d'inscription pour l'année demandée, chercher la dernière inscription active
                let enrollment = null;
                if (enrollments.length > 0) {
                    enrollment = enrollments[0];
                } else {
                    console.log(`[getMyDetails] Aucune inscription trouvée pour l'année ${selectedSchoolYear}, recherche de la dernière inscription active`);
                    const [lastEnrollments] = await pool.query(
                        `SELECT * FROM enrollments 
                         WHERE student_id = ? AND status = 'active' 
                         ORDER BY school_year DESC LIMIT 1`, [student.id]
                    );
                    if (lastEnrollments.length > 0) {
                        enrollment = lastEnrollments[0];
                        console.log(`[getMyDetails] Inscription trouvée pour l'année ${enrollment.school_year}`);
                    }
                }

                if (enrollment) {
                    student.class_id = enrollment.class_id;
                    student.school_year = enrollment.school_year;
                    student.has_enrollment = true;

                    // 4. Récupérer la classe si elle existe
                    if (enrollment.class_id) {
                        const [classes] = await pool.query(
                            `SELECT c.*, CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                         FROM classes c
                         LEFT JOIN teachers t ON c.main_teacher_id = t.id
                         WHERE c.id = ?`, [enrollment.class_id]
                        );
                        if (classes.length > 0) {
                            student.class_name = classes[0].name;
                            student.principal_teacher_name = classes[0].principal_teacher_name;

                            // Récupérer la scolarité depuis la table levels
                            const [levelInfo] = await pool.query(
                                'SELECT l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [enrollment.class_id]
                            );
                            if (levelInfo.length > 0) {
                                student.amount = levelInfo[0].amount;
                                student.amount_non_assigned = levelInfo[0].amount_non_assigned;

                                // Récupérer le statut d'affectation depuis student_assignments
                                const [assignmentRows] = await pool.query(
                                    'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student.id, enrollment.school_year]
                                );
                                let is_assigned = 0; // Par défaut, non affecté
                                if (assignmentRows.length > 0) {
                                    is_assigned = assignmentRows[0].is_assigned;
                                }

                                // Utiliser le montant approprié selon le statut d'affectation
                                student.total_due = (is_assigned == 0) ? levelInfo[0].amount_non_assigned : levelInfo[0].amount;
                                student.is_assigned = is_assigned;
                            }

                            // Récupérer l'effectif de la classe
                            const [effectifResult] = await pool.query(
                                `SELECT COUNT(DISTINCT e.student_id) as effectif
                             FROM enrollments e
                             WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?`, [enrollment.class_id, enrollment.school_year]
                            );
                            student.class_size = effectifResult[0].effectif;
                        }
                    }
                } else {
                    console.log(`[getMyDetails] Aucune inscription trouvée pour l'étudiant ${student.id}`);
                    student.has_enrollment = false;
                }

                // 4bis. Récupérer toutes les réductions actives et approuvées pour l'année scolaire de l'inscription trouvée
                let totalDiscount = 0;
                if (enrollment) {
                    const [discounts] = await pool.query(`
                    SELECT sd.amount
                    FROM student_discounts sd
                    WHERE sd.student_id = ?
                      AND sd.is_active = TRUE
                      AND sd.approved_by IS NOT NULL
                      AND (sd.school_year IS NULL OR sd.school_year = ?)
                `, [student.id, enrollment.school_year]);

                    discounts.forEach(discount => {
                        const montant = Number(String(discount.amount).replace(/\s/g, '').replace(',', '.'));
                        if (!isNaN(montant)) {
                            totalDiscount += montant;
                        } else {
                            console.error('[ERROR DASHBOARD] Montant de réduction non numérique:', discount.amount);
                        }
                    });
                }
                totalDiscount = Math.round(totalDiscount * 100) / 100;
                student.total_discount = totalDiscount;

                // 5. Paiements pour l'année scolaire de l'inscription trouvée
                if (enrollment) {
                    const [payments] = await pool.query(
                        `SELECT * FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND school_year = ?
                     ORDER BY payment_date DESC`, [student.id, enrollment.school_year]
                    );
                    student.payments = payments;
                    student.total_paid = payments.reduce((acc, p) => acc + Number(p.amount), 0);
                    const total_due2 = student.total_due || 0;
                    const total_discount2 = student.total_discount || 0;
                    const total_paid2 = student.total_paid || 0;
                    student.reste_a_payer = Math.max(0, total_due2 - total_discount2 - total_paid2);
                } else {
                    // Si pas d'inscription, pas de paiements
                    student.payments = [];
                    student.total_paid = 0;
                    student.reste_a_payer = 0;
                }

                return res.json({ student });
            } catch (error) {
                console.error('Erreur dans getMyDetails:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir les notes de l'étudiant connecté
        getMyGrades: async(req, res) => {
            try {
                // Récupérer l'ID de l'étudiant connecté
                const [currentStudent] = await pool.query(
                    'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                );

                if (currentStudent.length === 0) {
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                // Utiliser la méthode existante getStudentGrades avec l'ID de l'étudiant connecté
                req.params.id = currentStudent[0].id;
                return await studentController.getStudentGrades(req, res);
            } catch (error) {
                console.error('Erreur lors de la récupération des notes:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir le rang global de l'étudiant connecté
        getMyTrimesterRank: async(req, res) => {
            try {
                // Récupérer l'ID de l'étudiant connecté
                const [currentStudent] = await pool.query(
                    'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                );

                if (currentStudent.length === 0) {
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                // Utiliser la méthode existante getTrimesterRank avec l'ID de l'étudiant connecté
                req.params.id = currentStudent[0].id;
                return await studentController.getTrimesterRank(req, res);
            } catch (error) {
                console.error('Erreur lors de la récupération du rang:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir les rangs par matière de l'étudiant connecté
        getMySubjectRanks: async(req, res) => {
            try {
                // Récupérer l'ID de l'étudiant connecté
                const [currentStudent] = await pool.query(
                    'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                );

                if (currentStudent.length === 0) {
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                // Utiliser la méthode existante getSubjectRanks avec l'ID de l'étudiant connecté
                req.params.id = currentStudent[0].id;
                return await studentController.getSubjectRanks(req, res);
            } catch (error) {
                console.error('Erreur lors de la récupération des rangs par matière:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Calculer la moyenne annuelle et le rang annuel d'un étudiant
        getAnnualAverage: async(req, res) => {
            try {
                const { id } = req.params;
                const { school_year } = req.query;
                const selectedSchoolYear = school_year || getCurrentSchoolYear();

                console.log(`[ANNUAL-AVERAGE] Calcul de la moyenne annuelle pour l'étudiant ${id}, année ${selectedSchoolYear}`);

                // Vérifier que l'utilisateur a accès à cet étudiant
                if (req.user.role === 'parent') {
                    const [studentCheck] = await pool.query(
                        'SELECT id FROM students WHERE id = ? AND parent_code = ?', [id, req.user.parent_code]
                    );
                    if (studentCheck.length === 0) {
                        return res.status(403).json({ message: "Accès non autorisé à cet étudiant." });
                    }
                } else if (req.user.role === 'student') {
                    const [currentStudent] = await pool.query(
                        'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                    );
                    if (currentStudent.length === 0 || currentStudent[0].id != id) {
                        return res.status(403).json({ message: 'Accès non autorisé' });
                    }
                }

                // Récupérer la classe de l'étudiant
                const [enrollment] = await pool.query(
                    'SELECT class_id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = "active"', [id, selectedSchoolYear]
                );

                if (enrollment.length === 0) {
                    return res.status(404).json({ message: "L'étudiant n'est inscrit dans aucune classe pour cette année scolaire" });
                }

                const classId = enrollment[0].class_id;

                // Récupérer les moyennes de tous les trimestres pour cet étudiant
                const [studentGrades] = await pool.query(`
                SELECT 
                    g.semester,
                    CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne
                FROM grades g
                LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                WHERE g.student_id = ? AND g.class_id = ? AND g.school_year = ? AND g.is_published = 1
                GROUP BY g.semester
                ORDER BY g.semester
            `, [id, classId, selectedSchoolYear]);

                console.log(`[ANNUAL-AVERAGE] Notes de l'étudiant:`, studentGrades);

                // Calculer la moyenne annuelle avec les coefficients
                let totalWeightedSum = 0;
                let totalWeight = 0;
                const trimesters = {};

                studentGrades.forEach(grade => {
                    let coefficient = 1; // Coefficient par défaut pour le 1er trimestre

                    if (grade.semester === '2e trimestre' || grade.semester === '2 ème trimestre') {
                        coefficient = 2;
                    } else if (grade.semester === '3e trimestre' || grade.semester === '3 ème trimestre') {
                        coefficient = 2;
                    }

                    totalWeightedSum += parseFloat(grade.moyenne) * coefficient;
                    totalWeight += coefficient;
                    trimesters[grade.semester] = {
                        moyenne: parseFloat(grade.moyenne),
                        coefficient: coefficient
                    };
                });

                const annualAverage = totalWeight > 0 ? totalWeightedSum / totalWeight : 0;

                console.log(`[ANNUAL-AVERAGE] Moyenne annuelle calculée: ${annualAverage}`);

                // Calculer le rang annuel de l'étudiant
                // D'abord, récupérer tous les étudiants de la classe
                const [allStudentsInClass] = await pool.query(`
                SELECT e.student_id, s.first_name, s.last_name
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                WHERE e.class_id = ? AND e.school_year = ? AND e.status = 'active'
                ORDER BY s.first_name, s.last_name
            `, [classId, selectedSchoolYear]);

                // Ensuite, calculer les moyennes annuelles pour ceux qui ont des notes
                const [studentsWithAnnualAverages] = await pool.query(`
                SELECT 
                    g.student_id,
                    SUM(CASE 
                        WHEN g.semester = '1er trimestre' THEN CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) * 1
                        WHEN g.semester IN ('2e trimestre', '2 ème trimestre') THEN CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) * 2
                        WHEN g.semester IN ('3e trimestre', '3 ème trimestre') THEN CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) * 2
                        ELSE 0
                    END) as total_weighted_sum,
                    SUM(CASE 
                        WHEN g.semester = '1er trimestre' THEN 1
                        WHEN g.semester IN ('2e trimestre', '2 ème trimestre') THEN 2
                        WHEN g.semester IN ('3e trimestre', '3 ème trimestre') THEN 2
                        ELSE 0
                    END) as total_weight
                FROM grades g
                LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                WHERE g.class_id = ? AND g.school_year = ? AND g.is_published = 1
                GROUP BY g.student_id
                HAVING total_weight > 0
                ORDER BY (total_weighted_sum / total_weight) DESC
            `, [classId, selectedSchoolYear]);

                console.log(`[ANNUAL-AVERAGE] Total students in class:`, allStudentsInClass.length);
                console.log(`[ANNUAL-AVERAGE] Students with annual averages:`, studentsWithAnnualAverages.length);

                // Trouver le rang de l'étudiant parmi ceux qui ont des moyennes annuelles
                const studentRank = studentsWithAnnualAverages.findIndex(s => s.student_id === Number(id)) + 1;
                const totalStudents = allStudentsInClass.length; // Total des étudiants de la classe

                console.log(`[ANNUAL-AVERAGE] Rang de l'étudiant: ${studentRank}/${totalStudents}`);

                res.json({
                    student_id: id,
                    class_id: classId,
                    school_year: selectedSchoolYear,
                    moyenne_annuelle: parseFloat(annualAverage.toFixed(2)),
                    rank: studentRank,
                    total: totalStudents,
                    trimesters: trimesters,
                    calculation_details: {
                        total_weighted_sum: totalWeightedSum,
                        total_weight: totalWeight,
                        formula: "Moyenne = (T1×1 + T2×2 + T3×2) / 5"
                    }
                });

            } catch (error) {
                console.error('Erreur lors du calcul de la moyenne annuelle:', error);
                res.status(500).json({
                    message: 'Erreur lors du calcul de la moyenne annuelle',
                    details: error.message
                });
            }
        },

        // Obtenir l'effectif de la classe de l'étudiant connecté
        getMyClassEffectif: async(req, res) => {
            try {
                // Récupérer l'ID de l'étudiant connecté
                const [currentStudent] = await pool.query(
                    'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                );

                if (currentStudent.length === 0) {
                    return res.status(404).json({ message: 'Étudiant non trouvé' });
                }

                // Utiliser la méthode existante getStudentClassEffectif avec l'ID de l'étudiant connecté
                req.params.id = currentStudent[0].id;
                return await studentController.getStudentClassEffectif(req, res);
            } catch (error) {
                console.error('Erreur lors de la récupération de l\'effectif de classe:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Rang global de l'élève pour un trimestre
        getTrimesterRank: async(req, res) => {
            const studentId = req.params.id;
            const { semester, school_year } = req.query;
            if (!semester) return res.status(400).json({ message: 'Le trimestre est requis.' });

            try {
                // Déterminer l'année scolaire à utiliser
                const selectedSchoolYear = school_year || getCurrentSchoolYear();
                console.log(`[getTrimesterRank] Calcul du rang pour l'étudiant ${studentId}, trimestre ${semester}, année ${selectedSchoolYear}`);

                // 1. Trouver la classe de l'élève pour l'année scolaire spécifiée
                const [enrollments] = await pool.query(
                    `SELECT class_id FROM enrollments WHERE student_id = ? AND status = 'active' AND school_year = ?`, [studentId, selectedSchoolYear]
                );
                if (enrollments.length === 0) {
                    console.log(`[getTrimesterRank] Aucune inscription active trouvée pour l'étudiant ${studentId} en ${selectedSchoolYear}`);
                    return res.status(404).json({ message: 'Classe non trouvée pour cette année scolaire.' });
                }
                const classId = enrollments[0].class_id;
                console.log(`[getTrimesterRank] Classe trouvée: ${classId}`);

                // 2. Récupérer tous les élèves de la classe (même ceux sans notes)
                const [allStudents] = await pool.query(`
                SELECT DISTINCT e.student_id, s.first_name, s.last_name
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
                ORDER BY s.first_name, s.last_name
            `, [classId, selectedSchoolYear]);

                console.log(`[getTrimesterRank] Total d'élèves dans la classe: ${allStudents.length}`);

                // 3. Calculer la moyenne trimestrielle pour chaque élève qui a des notes
                const [studentsWithGrades] = await pool.query(`
                SELECT 
                    g.student_id,
                    CAST(SUM(moyenne_matiere * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne
                FROM (
                    SELECT 
                        g.student_id,
                        g.subject_id,
                        g.class_id,
                        g.semester,
                        g.school_year,
                        AVG(g.grade) as moyenne_matiere
                    FROM grades g
                    WHERE g.class_id = ? 
                    AND g.semester = ? 
                    AND g.school_year = ?
                    AND g.is_published = 1
                    GROUP BY g.student_id, g.subject_id, g.class_id, g.semester, g.school_year
                ) g
                LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                WHERE g.class_id = ?
                AND g.semester = ?
                AND g.school_year = ?
                GROUP BY g.student_id
                HAVING COUNT(DISTINCT g.subject_id) > 0
                ORDER BY moyenne DESC
            `, [classId, semester, selectedSchoolYear, classId, semester, selectedSchoolYear]);

                console.log(`[getTrimesterRank] Nombre d'élèves avec notes: ${studentsWithGrades.length}`);

                // 4. Créer un tableau complet avec tous les élèves et leurs moyennes
                const allStudentsWithAverages = allStudents.map(student => {
                    const studentWithGrade = studentsWithGrades.find(s => s.student_id === student.student_id);
                    return {
                        student_id: student.student_id,
                        first_name: student.first_name,
                        last_name: student.last_name,
                        moyenne: studentWithGrade ? studentWithGrade.moyenne : null
                    };
                });

                // 5. Trier par moyenne (les élèves sans notes sont en dernier)
                allStudentsWithAverages.sort((a, b) => {
                    if (a.moyenne === null && b.moyenne === null) return 0;
                    if (a.moyenne === null) return 1; // Les élèves sans notes en dernier
                    if (b.moyenne === null) return -1;
                    return b.moyenne - a.moyenne; // Tri décroissant par moyenne
                });

                // 6. Trouver le rang de l'élève
                const rank = allStudentsWithAverages.findIndex(r => r.student_id === Number(studentId)) + 1;
                const found = allStudentsWithAverages.find(r => r.student_id === Number(studentId));
                const myMoy = found ? found.moyenne : null;

                console.log(`[getTrimesterRank] Rang trouvé: ${rank}, Moyenne: ${myMoy}`);

                const rankText = rank === 1 ? '1er' : `${rank}ème`;
                res.json({
                    rank: rankText,
                    total: allStudents.length,
                    moyenne: myMoy
                });
            } catch (error) {
                console.error('[getTrimesterRank] Erreur:', error);
                res.status(500).json({ message: 'Erreur lors du calcul du rang.' });
            }
        },

        // Rangs par matière pour un étudiant
        getSubjectRanks: async(req, res) => {
            const studentId = req.params.id;
            let { semester, school_year } = req.query;
            if (!semester) return res.status(400).json({ message: 'Le trimestre est requis.' });

            try {
                // Normaliser le nom du trimestre (front envoie "1er trimestre" etc., la BDD stocke "TRIMESTRE 1" / "trimestre 1")
                const semesterLower = String(semester).toLowerCase().replace(/\s+/g, ' ').trim();
                if (semesterLower === '1er trimestre' || semesterLower === 'trimestre 1') {
                    semester = 'TRIMESTRE 1';
                } else if (semesterLower === '2e trimestre' || semesterLower === '2 ème trimestre' || semesterLower === 'trimestre 2') {
                    semester = 'TRIMESTRE 2';
                } else if (semesterLower === '3e trimestre' || semesterLower === '3 ème trimestre' || semesterLower === 'trimestre 3') {
                    semester = 'TRIMESTRE 3';
                }
                // Si la BDD a "trimestre 1" en minuscules, accepter les deux via une requête flexible (voir plus bas)

                // Déterminer l'année scolaire à utiliser
                const selectedSchoolYear = school_year || getCurrentSchoolYear();
                console.log(`[getSubjectRanks] Calcul des rangs par matière pour l'étudiant ${studentId}, trimestre ${semester}, année ${selectedSchoolYear}`);

                // 1. Trouver la classe de l'élève pour l'année scolaire spécifiée
                const [enrollments] = await pool.query(
                    `SELECT class_id FROM enrollments WHERE student_id = ? AND status = 'active' AND school_year = ?`, [studentId, selectedSchoolYear]
                );
                if (enrollments.length === 0) {
                    console.log(`[getSubjectRanks] Aucune inscription active trouvée pour l'étudiant ${studentId} en ${selectedSchoolYear}`);
                    return res.status(404).json({ message: 'Classe non trouvée pour cette année scolaire.' });
                }
                const classId = enrollments[0].class_id;
                console.log(`[getSubjectRanks] Classe trouvée: ${classId}`);

                // 2. Récupérer tous les élèves de la classe
                const [allStudents] = await pool.query(`
                SELECT DISTINCT e.student_id, s.first_name, s.last_name
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
                ORDER BY s.first_name, s.last_name
            `, [classId, selectedSchoolYear]);

                console.log(`[getSubjectRanks] Total d'élèves dans la classe: ${allStudents.length}`);

                // 3. Récupérer toutes les matières de la classe
                const [classSubjects] = await pool.query(`
                SELECT DISTINCT cs.subject_id, sub.name as subject_name
                FROM class_subjects cs
                JOIN subjects sub ON cs.subject_id = sub.id
                WHERE cs.class_id = ?
                ORDER BY sub.name
            `, [classId]);

                console.log(`[getSubjectRanks] Matières de la classe: ${classSubjects.length}`);

                // 4. Calculer les moyennes par matière pour tous les élèves (incluant les sous-matières)
                // Comparaison insensible à la casse pour semester (BDD peut avoir "TRIMESTRE 1" ou "trimestre 1")
                const [rows] = await pool.query(`
                SELECT 
                    g.subject_id,
                    sub.name as subject_name,
                    g.student_id,
                    g.sub_subject_id,
                    fss.name as sub_subject_name,
                    CAST(AVG(g.grade) AS DECIMAL(5,2)) as moyenne,
                    CASE 
                        WHEN g.sub_subject_id IS NOT NULL THEN CONCAT(sub.name, ' - ', fss.name)
                        ELSE sub.name
                    END as display_name
                FROM grades g
                JOIN subjects sub ON g.subject_id = sub.id
                LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                WHERE g.class_id = ? 
                AND LOWER(TRIM(g.semester)) = LOWER(TRIM(?))
                AND g.school_year = ?
                AND g.is_published = 1
                GROUP BY g.subject_id, sub.name, g.student_id, g.sub_subject_id, fss.name
                ORDER BY g.subject_id, g.sub_subject_id, moyenne DESC
            `, [classId, semester, selectedSchoolYear]);

                console.log(`[getSubjectRanks] Nombre de notes trouvées: ${rows.length}`);

                // 5. Organiser les données par matière et calculer les rangs (incluant les sous-matières)
                const subjectRanks = {};
                const subjects = {};

                // Initialiser toutes les matières avec tous les élèves
                classSubjects.forEach(subject => {
                    subjects[subject.subject_name] = allStudents.map(student => ({
                        student_id: student.student_id,
                        moyenne: null
                    }));
                });

                // Remplir avec les moyennes des élèves qui ont des notes (matières principales et sous-matières)
                rows.forEach(row => {
                    const subjectKey = row.display_name; // Utiliser le nom d'affichage (matière ou sous-matière)

                    // Créer une entrée pour cette matière/sous-matière si elle n'existe pas
                    if (!subjects[subjectKey]) {
                        subjects[subjectKey] = allStudents.map(student => ({
                            student_id: student.student_id,
                            moyenne: null
                        }));
                    }

                    const studentIndex = subjects[subjectKey].findIndex(s => s.student_id === row.student_id);
                    if (studentIndex !== -1) {
                        subjects[subjectKey][studentIndex].moyenne = row.moyenne;
                    }
                });

                // Calculer les rangs pour chaque matière (seulement si l'étudiant a des notes)
                Object.keys(subjects).forEach(subjectName => {
                    const students = subjects[subjectName];

                    // Vérifier si l'étudiant a des notes dans cette matière
                    const studentHasGrades = students.some(s => s.student_id === Number(studentId) && s.moyenne !== null);

                    if (!studentHasGrades) {
                        console.log(`[getSubjectRanks] L'étudiant ${studentId} n'a pas de notes en ${subjectName}, ignoré`);
                        return; // Ignorer cette matière
                    }

                    // Trier par moyenne (les élèves sans notes sont en dernier)
                    students.sort((a, b) => {
                        if (a.moyenne === null && b.moyenne === null) return 0;
                        if (a.moyenne === null) return 1; // Les élèves sans notes en dernier
                        if (b.moyenne === null) return -1;
                        return b.moyenne - a.moyenne; // Tri décroissant par moyenne
                    });

                    const rank = students.findIndex(s => s.student_id === Number(studentId)) + 1;
                    if (rank > 0) {
                        const rankText = rank === 1 ? '1er' : `${rank}ème`;
                        subjectRanks[subjectName] = rankText;
                        console.log(`[getSubjectRanks] Rang pour ${subjectName}: ${rankText}`);
                    }
                });

                // 3.5. Calculer le rang de la matière "Français" principale (moyenne des sous-matières)
                const frenchSubSubjects = ['Français - Grammaire', 'Français - Expression écrite', 'Français - Orthographe'];
                const hasFrenchSubSubjects = frenchSubSubjects.some(sub => subjectRanks[sub]);

                if (hasFrenchSubSubjects) {
                    console.log(`[getSubjectRanks] Calcul du rang pour la matière "Français" principale`);

                    // Récupérer les moyennes françaises pour tous les élèves
                    const [frenchAverages] = await pool.query(`
                        SELECT 
                            g.student_id,
                            AVG(g.grade) as moyenne_francais
                        FROM grades g
                        JOIN subjects sub ON g.subject_id = sub.id
                        WHERE g.class_id = ? 
                        AND LOWER(TRIM(g.semester)) = LOWER(TRIM(?))
                        AND g.school_year = ?
                        AND g.is_published = 1
                        AND sub.name = 'Français'
                        AND g.sub_subject_id IS NOT NULL
                        GROUP BY g.student_id
                        ORDER BY moyenne_francais DESC
                    `, [classId, semester, selectedSchoolYear]);

                    console.log(`[getSubjectRanks] Moyennes françaises calculées:`, frenchAverages);

                    // Trouver le rang de l'étudiant
                    const rank = frenchAverages.findIndex(s => s.student_id === Number(studentId)) + 1;
                    if (rank > 0) {
                        const rankText = rank === 1 ? '1er' : `${rank}ème`;
                        subjectRanks['Français'] = rankText;
                        console.log(`[getSubjectRanks] Rang pour "Français" principal: ${rankText}`);
                    }
                }

                // 4. Créer les bilans basés sur les matières qui ont des notes dans cette classe
                const bilanTypes = {};

                // Grouper les matières par type basé sur les données réelles
                const subjectsByType = {
                    'LITTERAIRES': [],
                    'SCIENTIFIQUES': [],
                    'AUTRES': []
                };

                // Récupérer les types des matières de la classe (indépendamment du fait qu'il y ait déjà des notes publiées)
                // Cela permet de calculer les bilans même si, par exemple, seules certaines matières d'un type ont des notes.
                const [subjectTypes] = await pool.query(`
                        SELECT DISTINCT sub.name, sub.type
                        FROM class_subjects cs
                        JOIN subjects sub ON cs.subject_id = sub.id
                        WHERE cs.class_id = ?
                        AND sub.type IN ('LITTERAIRES', 'SCIENTIFIQUES', 'AUTRES')
                    `, [classId]);

                console.log(`[getSubjectRanks] Matières de la classe par type:`, subjectTypes);

                // Grouper par type
                subjectTypes.forEach(subject => {
                    if (subjectsByType[subject.type]) {
                        subjectsByType[subject.type].push(subject.name);
                    }
                });

                // Créer les bilans pour chaque type qui a des matières
                Object.keys(subjectsByType).forEach(type => {
                    if (subjectsByType[type].length > 0) {
                        const bilanName = `Bilan ${type}`;
                        bilanTypes[bilanName] = subjectsByType[type];
                        console.log(`[getSubjectRanks] Bilan créé: ${bilanName} avec les matières:`, subjectsByType[type]);
                    }
                });

                Object.keys(bilanTypes).forEach(bilanName => {
                    const matieres = bilanTypes[bilanName];
                    console.log(`[getSubjectRanks] Calcul du rang pour ${bilanName} avec les matières:`, matieres);
                    const bilanStudents = {};

                    // Récupérer les moyennes des matières du bilan pour tous les élèves
                    // Gérer spécialement les sous-matières françaises
                    rows.forEach(row => {
                        if (matieres.includes(row.subject_name)) {
                            if (!bilanStudents[row.student_id]) {
                                bilanStudents[row.student_id] = {
                                    total: 0,
                                    count: 0,
                                    subjects: new Set(), // Pour éviter de compter plusieurs fois la même matière
                                    frenchSubSubjects: new Map() // Pour gérer les sous-matières françaises
                                };
                            }

                            // Gestion spéciale pour les sous-matières françaises
                            if (row.sub_subject_id && row.subject_name.toLowerCase().includes('français')) {
                                const frenchKey = `${row.subject_name}_${row.student_id}`;
                                if (!bilanStudents[row.student_id].frenchSubSubjects.has(frenchKey)) {
                                    bilanStudents[row.student_id].frenchSubSubjects.set(frenchKey, {
                                        total: 0,
                                        count: 0,
                                        subSubjects: new Set()
                                    });
                                }

                                const frenchData = bilanStudents[row.student_id].frenchSubSubjects.get(frenchKey);
                                if (!frenchData.subSubjects.has(row.sub_subject_name)) {
                                    frenchData.total += parseFloat(row.moyenne);
                                    frenchData.count += 1;
                                    frenchData.subSubjects.add(row.sub_subject_name);
                                    console.log(`[getSubjectRanks] Ajout sous-matière française ${row.sub_subject_name} (${row.moyenne}) pour étudiant ${row.student_id}`);
                                }
                            } else {
                                // Matière normale (pas de sous-matière)
                                const subjectKey = row.subject_name;
                                if (!bilanStudents[row.student_id].subjects.has(subjectKey)) {
                                    bilanStudents[row.student_id].total += parseFloat(row.moyenne);
                                    bilanStudents[row.student_id].count += 1;
                                    bilanStudents[row.student_id].subjects.add(subjectKey);
                                    console.log(`[getSubjectRanks] Ajout de ${row.subject_name} (${row.moyenne}) pour étudiant ${row.student_id}`);
                                }
                            }
                        }
                    });

                    // Calculer les moyennes finales en incluant les moyennes françaises calculées
                    Object.keys(bilanStudents).forEach(studentId => {
                        const student = bilanStudents[studentId];

                        // Ajouter les moyennes des sous-matières françaises
                        student.frenchSubSubjects.forEach((frenchData, frenchKey) => {
                            if (frenchData.count > 0) {
                                const frenchAverage = frenchData.total / frenchData.count;
                                student.total += frenchAverage;
                                student.count += 1;
                                console.log(`[getSubjectRanks] Moyenne française calculée pour étudiant ${studentId}: ${frenchAverage.toFixed(2)}`);
                            }
                        });
                    });

                    // S'assurer que tous les élèves de la classe sont inclus dans le calcul
                    allStudents.forEach(student => {
                        if (!bilanStudents[student.student_id]) {
                            bilanStudents[student.student_id] = {
                                total: 0,
                                count: 0,
                                subjects: new Set(),
                                frenchSubSubjects: new Map()
                            };
                        }
                    });

                    console.log(`[getSubjectRanks] Étudiants trouvés pour ${bilanName}:`, Object.keys(bilanStudents));

                    // Vérifier si l'étudiant a des notes dans ce bilan
                    if (!bilanStudents[studentId] || bilanStudents[studentId].count === 0) {
                        console.log(`[getSubjectRanks] L'étudiant ${studentId} n'a pas de notes dans ${bilanName}, ignoré`);
                        return; // Ignorer ce bilan
                    }

                    // Calculer la moyenne du bilan pour chaque élève (seulement ceux qui ont des notes)
                    const bilanAverages = Object.keys(bilanStudents)
                        .filter(sId => bilanStudents[sId].count > 0)
                        .map(studentId => ({
                            student_id: parseInt(studentId),
                            moyenne: bilanStudents[studentId].total / bilanStudents[studentId].count
                        })).sort((a, b) => b.moyenne - a.moyenne);

                    console.log(`[getSubjectRanks] Moyennes triées pour ${bilanName}:`, bilanAverages);

                    // Trouver le rang de l'étudiant dans ce bilan
                    const rank = bilanAverages.findIndex(s => s.student_id === Number(studentId)) + 1;
                    console.log(`[getSubjectRanks] Rang de l'étudiant ${studentId} dans ${bilanName}: ${rank}`);

                    if (rank > 0) {
                        const rankText = rank === 1 ? '1er' : `${rank}ème`;
                        subjectRanks[bilanName] = rankText;
                        console.log(`[getSubjectRanks] Rang final pour ${bilanName}: ${rankText}`);
                    } else {
                        console.log(`[getSubjectRanks] Aucun rang trouvé pour ${bilanName}`);
                    }
                });

                console.log(`[getSubjectRanks] Rangs finaux:`, subjectRanks);
                res.json({
                    ranks: subjectRanks
                });
            } catch (error) {
                console.error('[getSubjectRanks] Erreur:', error);
                res.status(500).json({ message: 'Erreur lors du calcul des rangs par matière.' });
            }
        },

        // Obtenir le nombre total de matières d'une classe
        getClassSubjectsCount: async(req, res) => {
            const { class_id, school_year } = req.query;

            if (!class_id) {
                return res.status(400).json({ message: "L'ID de la classe est requis." });
            }

            try {
                const selectedSchoolYear = school_year || getCurrentSchoolYear();

                // Récupérer le nombre total de matières de la classe
                const [subjectsCount] = await pool.query(`
                SELECT COUNT(DISTINCT cs.subject_id) as total_subjects
                FROM class_subjects cs
                JOIN subjects sub ON cs.subject_id = sub.id
                WHERE cs.class_id = ?
            `, [class_id]);

                console.log(`[getClassSubjectsCount] Nombre de matières pour la classe ${class_id}: ${subjectsCount[0].total_subjects}`);

                res.json({
                    total_subjects: subjectsCount[0].total_subjects,
                    class_id: class_id,
                    school_year: selectedSchoolYear
                });
            } catch (error) {
                console.error('[getClassSubjectsCount] Erreur:', error);
                res.status(500).json({ message: 'Erreur lors du calcul du nombre de matières.' });
            }
        },

        // Obtenir les absences d'un étudiant spécifique
        getStudentAbsences: async(req, res) => {
            try {
                const studentId = req.params.id;
                let query = `
                SELECT 
                    a.*, 
                    c.name as class_name, 
                    sub.name as subject_name,
                    t.first_name as teacher_first_name, t.last_name as teacher_last_name
                FROM absences a
                JOIN classes c ON a.class_id = c.id
                JOIN subjects sub ON a.subject_id = sub.id
                JOIN teachers t ON a.teacher_id = t.id
                WHERE a.student_id = ?`;
                const params = [studentId];
                if (req.query.school_year) {
                    query += ' AND a.school_year = ?';
                    params.push(req.query.school_year);
                }
                query += ' ORDER BY a.date DESC';
                const [absences] = await pool.query(query, params);
                res.json(absences);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },


        // Calcul de la moyenne annuelle pour un élève
        getAnnualAverage: async(req, res) => {
            const studentId = req.params.id;
            try {
                // Trouver la classe active de l'élève
                const [enrollments] = await pool.query(
                    `SELECT class_id FROM enrollments WHERE student_id = ? AND status = 'active'` + (req.query.school_year ? ' AND school_year = ?' : ''),
                    req.query.school_year ? [studentId, req.query.school_year] : [studentId]
                );
                if (enrollments.length === 0) return res.status(404).json({ message: 'Classe non trouvée.' });
                const classId = enrollments[0].class_id;

                // Récupérer les moyennes de chaque trimestre pour tous les élèves de la classe
                let query = `
                SELECT 
                    g.student_id,
                    g.semester,
                    SUM(g.grade * COALESCE(g.coefficient,1)) / SUM(COALESCE(g.coefficient,1)) as moyenne
                FROM grades g
                WHERE g.class_id = ? AND g.is_published = 1`;
                const params = [classId];
                if (req.query.school_year) {
                    query += ' AND g.school_year = ?';
                    params.push(req.query.school_year);
                }
                query += ' GROUP BY g.student_id, g.semester';
                const [allTrimesters] = await pool.query(query, params);

                // Regrouper par élève
                const annuals = {};
                allTrimesters.forEach(row => {
                    if (!annuals[row.student_id]) annuals[row.student_id] = { t1: undefined, t2: undefined, t3: undefined };
                    if (row.semester === '1er trimestre') annuals[row.student_id].t1 = Number(row.moyenne);
                    if (row.semester === '2e trimestre' || row.semester === '2 ème trimestre') annuals[row.student_id].t2 = Number(row.moyenne);
                    if (row.semester === '3e trimestre' || row.semester === '3 ème trimestre') annuals[row.student_id].t3 = Number(row.moyenne);
                });

                // Calculer la moyenne annuelle pour chaque élève avec coefficients 1,2,3
                const annualAverages = Object.entries(annuals).map(([sid, t]) => {
                    // On vérifie que les trois trimestres sont présents (même si l'un d'eux est à 0)
                    const trimestresPublies = [t.t1, t.t2, t.t3].every(val => val !== undefined);
                    // Ajout du log détaillé pour l'élève demandé
                    if (Number(sid) === Number(studentId)) {
                        console.log('[DEBUG ANNUAL] Élève:', sid, 'T1:', t.t1, 'T2:', t.t2, 'T3:', t.t3, 'trimestresPublies:', trimestresPublies);
                        if (trimestresPublies) {
                            const moy = ((t.t1 || 0) * 1 + (t.t2 || 0) * 2 + (t.t3 || 0) * 2) / 5;
                            console.log('[DEBUG ANNUAL] Moyenne annuelle calculée:', moy);
                        } else {
                            console.log('[DEBUG ANNUAL] Moyenne annuelle non calculée (trimestres manquants)');
                        }
                    }
                    return {
                        student_id: Number(sid),
                        moyenne_annuelle: trimestresPublies ? ((t.t1 || 0) * 1 + (t.t2 || 0) * 2 + (t.t3 || 0) * 2) / 5 : null
                    };
                }).filter(e => e.moyenne_annuelle !== null && !isNaN(e.moyenne_annuelle));

                // Trier par moyenne décroissante
                annualAverages.sort((a, b) => b.moyenne_annuelle - a.moyenne_annuelle);

                // Trouver la moyenne et le rang de l'élève courant
                const myIndex = annualAverages.findIndex(e => e.student_id === Number(studentId));
                const myAnnual = annualAverages[myIndex];

                // Compter tous les étudiants de la classe
                const [totalStudentsInClass] = await pool.query(`
                SELECT COUNT(*) as total
                FROM enrollments
                WHERE class_id = ? AND school_year = ? AND status = 'active'
            `, [classId, req.query.school_year || getCurrentSchoolYear()]);

                res.json({
                    moyenne_annuelle: myAnnual && !isNaN(myAnnual.moyenne_annuelle) ? Number(myAnnual.moyenne_annuelle.toFixed(2)) : null,
                    rank: myIndex >= 0 ? myIndex + 1 : null,
                    total: totalStudentsInClass[0].total
                });
            } catch (error) {
                console.error(error);
                res.status(500).json({ message: 'Erreur lors du calcul de la moyenne annuelle.' });
            }
        },

        // Réinscription d'un élève existant pour une nouvelle année scolaire
        reinscribeStudent: async(req, res) => {
            const { id } = req.params;
            const { class_id, payment_amount, school_year, parent_first_name, parent_last_name, parent_phone, parent_email, parent_contact, is_assigned, reliquat_payment, payment_method, check_number, bank_name, issue_date, transfer_number, transfer_bank } = req.body;

            if (!class_id || payment_amount === undefined || !school_year) {
                return res.status(400).json({ message: 'Classe, montant du paiement et année scolaire requis.' });
            }

            // Validation du montant de paiement pour la réinscription
            if (Number(payment_amount) <= 0) {
                return res.status(400).json({ message: 'Le montant du paiement doit être supérieur à 0.' });
            }

            let connection;
            try {
                connection = await pool.getConnection();
                await connection.beginTransaction();

                // Vérifier si l'élève est déjà inscrit pour cette année scolaire
                const [existing] = await connection.query(
                    'SELECT id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = "active"', [id, school_year]
                );
                if (existing.length > 0) {
                    console.log(`[REINSCRIPTION] Refusée : élève ${id} déjà inscrit pour l'année ${school_year}`);
                    await connection.rollback();
                    return res.status(400).json({ message: 'Cet élève est déjà inscrit pour cette année scolaire.' });
                }

                // Récupérer les infos actuelles du parent et de l'élève (inclure les codes)
                const [current] = await connection.query('SELECT parent_first_name, parent_last_name, parent_phone, parent_email, parent_contact, first_name, last_name, date_of_birth, gender, city, registration_number, student_code, parent_code FROM students WHERE id = ?', [id]);
                const old = current[0] || {};
                console.log('[REINSCRIPTION] Infos élève AVANT update:', old);

                // Validation du montant de paiement par rapport aux frais d'inscription
                let total_due = 0;

                if (class_id) {
                    const [classInfo] = await connection.query('SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]);
                    if (classInfo.length > 0) {
                        total_due = is_assigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;
                    }
                }

                if (Number(payment_amount) < total_due) {
                    await connection.rollback();
                    return res.status(400).json({
                        message: `Montant insuffisant. Vous devez payer au minimum ${total_due.toLocaleString('fr-FR')} F CFA (frais d'inscription complets). Montant saisi: ${Number(payment_amount).toLocaleString('fr-FR')} F CFA`
                    });
                }

                // Mettre à jour les infos parentales uniquement si fournies
                await connection.query(
                    `UPDATE students SET 
                    parent_first_name = ?, 
                    parent_last_name = ?, 
                    parent_phone = ?, 
                    parent_email = ?, 
                    parent_contact = ?
                 WHERE id = ?`, [
                        parent_first_name !== undefined ? parent_first_name : old.parent_first_name,
                        parent_last_name !== undefined ? parent_last_name : old.parent_last_name,
                        parent_phone !== undefined ? parent_phone : old.parent_phone,
                        parent_email !== undefined ? parent_email : old.parent_email,
                        parent_contact !== undefined ? parent_contact : old.parent_contact,
                        id
                    ]
                );

                // Vérifier les infos élève après update
                const [after] = await connection.query('SELECT parent_first_name, parent_last_name, parent_phone, parent_email, parent_contact, first_name, last_name, date_of_birth, gender, city, registration_number FROM students WHERE id = ?', [id]);
                console.log('[REINSCRIPTION] Infos élève APRÈS update:', after[0]);

                // Désactiver l'inscription active de l'élève pour cette année scolaire (sécurité)
                await connection.query(
                    'UPDATE enrollments SET status = "inactive" WHERE student_id = ? AND school_year = ? AND status = "active"', [id, school_year]
                );

                // Créer la nouvelle inscription pour la nouvelle année scolaire
                await connection.query(
                    'INSERT INTO enrollments (student_id, class_id, status, enrollment_date, school_year, created_by) VALUES (?, ?, "active", NOW(), ?, ?)', [id, class_id, school_year, req.user.id]
                );

                // Créer automatiquement les soldes des versements pour cet étudiant
                try {
                    // Utiliser la fonction JavaScript robuste au lieu de la procédure stockée
                    await createStudentInstallmentBalancesManually(id, class_id, school_year);
                    console.log('=== [DEBUG] Soldes des versements créés automatiquement avec la fonction JavaScript lors de la réinscription');

                    // CRÉER TOUS LES SOLDES INITIAUX DES VERSEMENTS DÈS LA RÉINSCRIPTION
                    console.log('=== [DEBUG] Création de tous les soldes initiaux des versements...');

                    // Récupérer les versements configurés pour cette classe selon le statut d'affectation
                    const [allInstallments] = await connection.query(
                        `SELECT li.* FROM level_installments li
                         JOIN classes c ON li.level_id = c.level_id
                         WHERE c.id = ? AND li.payment_type = ?
                         ORDER BY li.installment_number`, [class_id, is_assigned ? 'assigned' : 'non_assigned']
                    );

                    console.log(`[RÉINSCRIPTION] Création des soldes initiaux pour ${allInstallments.length} versements`);

                    for (const installment of allInstallments) {
                        // Créer le solde initial pour chaque versement
                        await connection.query(`
                            INSERT INTO student_installment_balances 
                            (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                            VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                            ON DUPLICATE KEY UPDATE
                            updated_at = NOW()
                        `, [id, installment.id, installment.amount, installment.amount, school_year]);

                        console.log(`[RÉINSCRIPTION] Solde initial créé pour versement ${installment.installment_number}: ${installment.amount} F CFA`);
                    }

                    console.log('=== [DEBUG] Tous les soldes initiaux des versements ont été créés avec succès');

                } catch (error) {
                    console.error('=== [DEBUG] Erreur lors de la création des soldes des versements:', error);
                    // Ne pas faire échouer la réinscription si la création des versements échoue
                }

                // Créer l'entrée d'affectation pour la nouvelle année scolaire
                const assignmentNote = 'Réinscription pour nouvelle année scolaire';
                await connection.query(
                    'INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_by, notes) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE is_assigned = VALUES(is_assigned), assigned_by = VALUES(assigned_by), notes = VALUES(notes), assigned_date = CURRENT_TIMESTAMP', [id, school_year, is_assigned !== undefined ? is_assigned : 0, req.user.id, assignmentNote]
                );

                // Enregistrer le paiement pour la nouvelle année scolaire
                if (payment_amount > 0) {
                    let paymentId = null;

                    if (payment_method === 'check') {
                        // Validation pour les chèques
                        if (!check_number || !bank_name || !issue_date) {
                            await connection.rollback();
                            return res.status(400).json({
                                message: 'Pour un paiement par chèque, le numéro de chèque, la banque et la date d\'émission sont requis.'
                            });
                        }

                        // Enregistrer le chèque dans la table check_payments
                        await connection.query(
                            'INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())', [id, payment_amount, check_number, bank_name, issue_date, 'check', 'pending']
                        );
                    } else if (payment_method === 'transfer') {
                        // Validation pour les virements
                        if (!transfer_number || !transfer_bank) {
                            await connection.rollback();
                            return res.status(400).json({
                                message: 'Pour un paiement par virement, le numéro de virement et la banque sont requis.'
                            });
                        }

                        // Enregistrer le virement dans la table check_payments avec statut 'approved'
                        await connection.query(
                            'INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())', [id, payment_amount, transfer_number, transfer_bank, new Date().toISOString().split('T')[0], 'transfer', 'approved']
                        );

                        // Créer automatiquement un paiement dans la table payments via safeInsertPayment
                        const paymentResult = await safeInsertPayment(connection, {
                            studentId: id,
                            amount: payment_amount,
                            schoolYear: school_year,
                            classId: class_id,
                            userId: req.user.id,
                            handleSurplus: true
                        });
                        paymentId = paymentResult.insertId;
                    } else {
                        // Paiement en espèces via safeInsertPayment
                        const paymentResult = await safeInsertPayment(connection, {
                            studentId: id,
                            amount: payment_amount,
                            schoolYear: school_year,
                            classId: class_id,
                            userId: req.user.id,
                            handleSurplus: true
                        });
                        paymentId = paymentResult.insertId;
                    }

                    // Gérer les paiements de versements et les surplus
                    if (paymentId) {
                        // Récupérer les versements configurés pour cette classe
                        const [installments] = await connection.query(`
                            SELECT li.* FROM level_installments li
                            JOIN classes c ON li.level_id = c.level_id
                            WHERE c.id = ? AND li.payment_type = ?
                            ORDER BY li.installment_number
                        `, [class_id, is_assigned ? 'assigned' : 'non_assigned']);

                        if (installments.length > 0) {
                            // Calculer les frais d'inscription pour cette classe
                            const [classInfo] = await connection.query(
                                'SELECT l.registration_fee_assigned, l.registration_fee_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
                            );
                            const registrationFee = is_assigned ? classInfo[0].registration_fee_assigned : classInfo[0].registration_fee_non_assigned;

                            // Si le montant payé dépasse les frais d'inscription, le surplus sera géré automatiquement par handlePaymentSurplus
                            if (payment_amount > registrationFee) {
                                const surplus = payment_amount - registrationFee;
                                console.log(`[REINSCRIPTION] Surplus détecté: ${surplus} F CFA - sera géré automatiquement par handlePaymentSurplus`);
                            } else {
                                // Si le montant payé couvre seulement les frais d'inscription
                                console.log(`[REINSCRIPTION] Montant payé couvre seulement les frais d'inscription: ${payment_amount} F CFA`);
                            }
                        }
                    }
                }

                // Enregistrer le paiement du reliquat pour l'année précédente
                if (reliquat_payment && reliquat_payment > 0) {
                    let previousYear = '';
                    if (school_year && school_year.includes('-')) {
                        const startYear = Number(school_year.split('-')[0]);
                        previousYear = `${startYear - 1}-${startYear}`;
                    }

                    if (previousYear) {
                        let reliquatPaymentId = null;

                        if (payment_method === 'check') {
                            // Pour le reliquat par chèque, créer un nouveau chèque
                            await connection.query(
                                'INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())', [id, reliquat_payment, check_number, bank_name, issue_date, 'check', 'pending']
                            );
                        } else if (payment_method === 'transfer') {
                            // Pour le reliquat par virement, créer un virement approuvé
                            await connection.query(
                                'INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())', [id, reliquat_payment, transfer_number, transfer_bank, new Date().toISOString().split('T')[0], 'transfer', 'approved']
                            );

                            // Créer automatiquement un paiement dans la table payments via safeInsertPayment
                            const reliquatPaymentResult = await safeInsertPayment(connection, {
                                studentId: id,
                                amount: reliquat_payment,
                                schoolYear: previousYear,
                                userId: req.user.id,
                                handleSurplus: true
                            });
                            reliquatPaymentId = reliquatPaymentResult.insertId;
                        } else {
                            // Paiement en espèces pour le reliquat via safeInsertPayment
                            const reliquatPaymentResult = await safeInsertPayment(connection, {
                                studentId: id,
                                amount: reliquat_payment,
                                schoolYear: previousYear,
                                userId: req.user.id,
                                handleSurplus: true
                            });
                            reliquatPaymentId = reliquatPaymentResult.insertId;
                        }

                        // Gérer les paiements de versements pour le reliquat de l'année précédente
                        if (reliquatPaymentId) {
                            // Récupérer la classe de l'année précédente
                            const [prevEnrollment] = await connection.query(
                                'SELECT class_id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = "active"', [id, previousYear]
                            );

                            if (prevEnrollment.length > 0) {
                                const prevClassId = prevEnrollment[0].class_id;

                                // Récupérer le statut d'affectation de l'année précédente
                                const [prevAssignment] = await connection.query(
                                    'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [id, previousYear]
                                );
                                const prevIsAssigned = prevAssignment.length > 0 ? prevAssignment[0].is_assigned : 0;

                                // Récupérer les versements de l'année précédente
                                const [prevInstallments] = await connection.query(`
                                    SELECT li.* FROM level_installments li
                                    JOIN classes c ON li.level_id = c.level_id
                                    WHERE c.id = ? AND li.payment_type = ?
                                    ORDER BY li.installment_number
                                `, [prevClassId, prevIsAssigned ? 'assigned' : 'non_assigned']);

                                if (prevInstallments.length > 0) {
                                    // Répartir le reliquat sur les versements en retard de l'année précédente
                                    let remainingReliquat = reliquat_payment;

                                    for (const installment of prevInstallments) {
                                        if (remainingReliquat <= 0) break;

                                        // Vérifier le solde actuel du versement
                                        const [currentBalance] = await connection.query(
                                            `SELECT sib.balance FROM student_installment_balances sib
                                             WHERE sib.student_id = ? AND sib.level_installment_id = ? AND sib.school_year = ?`, [id, installment.id, previousYear]
                                        );

                                        const currentBalanceAmount = currentBalance[0] ? currentBalance[0].balance : installment.amount;

                                        if (currentBalanceAmount > 0) {
                                            const amountToApply = Math.min(remainingReliquat, currentBalanceAmount);

                                            // Créer le paiement de versement pour le reliquat
                                            await connection.query(
                                                `INSERT INTO installment_payments 
                                                 (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                                                 VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [installment.id, id, amountToApply, payment_method, `Reliquat année précédente - versement ${installment.installment_number}`, req.user.id, previousYear]
                                            );

                                            remainingReliquat -= amountToApply;
                                            console.log(`[REINSCRIPTION] Reliquat de ${amountToApply} F CFA appliqué au versement ${installment.installment_number} de l'année ${previousYear}`);
                                        }
                                    }

                                    // Mettre à jour les soldes des versements de l'année précédente directement
                                    if (prevInstallments.length > 0) {
                                        // CORRECTION: Utiliser une approche en deux étapes pour le balance
                                        // Étape 1: Mettre à jour amount_paid
                                        await connection.query(`
                                            UPDATE student_installment_balances 
                                            SET amount_paid = amount_paid + ?,
                                                last_payment_date = NOW()
                                            WHERE student_id = ? 
                                            AND level_installment_id = ? 
                                            AND school_year = ?
                                        `, [reliquat_payment, id, prevInstallments[0].id, previousYear]);

                                        // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                                        await connection.query(`
                                            UPDATE student_installment_balances 
                                            SET balance = total_amount - amount_paid
                                            WHERE student_id = ? 
                                            AND level_installment_id = ? 
                                            AND school_year = ?
                                        `, [id, prevInstallments[0].id, previousYear]);
                                    }
                                }
                            }
                        }
                    }
                }

                await connection.commit();

                // Récupérer le résumé financier pour l'année courante (nouvelle inscription)
                const summary = await getStudentFinancialSummary(connection, id, class_id, school_year);
                // Récupérer le résumé financier pour l'année précédente (reliquat)
                let previousYear = '';
                if (school_year && school_year.includes('-')) {
                    const startYear = Number(school_year.split('-')[0]);
                    previousYear = `${startYear - 1}-${startYear}`;
                }
                let summaryPreviousYear = null;
                let previousClassId = null;
                let previousIsAssigned = null;
                if (previousYear) {
                    // Récupérer la classe de l'année précédente
                    const [prevEnroll] = await connection.query(
                        'SELECT e.class_id FROM enrollments e WHERE e.student_id = ? AND e.school_year = ?', [id, previousYear]
                    );
                    if (prevEnroll.length > 0) {
                        previousClassId = prevEnroll[0].class_id;
                    }

                    // Récupérer le statut d'affectation depuis student_assignments
                    const [assignmentRows] = await connection.query(
                        'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [id, previousYear]
                    );
                    previousIsAssigned = assignmentRows.length > 0 ? assignmentRows[0].is_assigned : 0;
                    summaryPreviousYear = await getStudentFinancialSummary(connection, id, previousClassId, previousYear, previousIsAssigned);
                    // Ajouter le statut d'affectation à summaryPreviousYear
                    if (summaryPreviousYear) summaryPreviousYear.is_assigned = previousIsAssigned;
                }
                // Ajout de logs détaillés pour debug
                console.log('[REINSCRIPTION] Résumé financier année courante:', summary);
                console.log('[REINSCRIPTION] Résumé financier année précédente:', summaryPreviousYear);

                res.status(200).json({
                    message: 'Réinscription effectuée avec succès.',
                    student_code: old.student_code,
                    parent_code: old.parent_code,
                    student_identity: {
                        first_name: old.first_name,
                        last_name: old.last_name,
                        date_of_birth: old.date_of_birth,
                        gender: old.gender,
                        city: old.city,
                        registration_number: old.registration_number,
                        parent_first_name: old.parent_first_name,
                        parent_last_name: old.parent_last_name,
                        parent_phone: old.parent_phone,
                        parent_email: old.parent_email,
                        parent_contact: old.parent_contact
                    },
                    summary,
                    summaryPreviousYear
                });
            } catch (error) {
                if (connection) await connection.rollback();
                console.error('Erreur lors de la réinscription:', error);
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        // Résumé financier de l'année précédente pour un élève
        getStudentPreviousYearSummary: async(req, res) => {
            const { id } = req.params;
            const { school_year } = req.query;
            if (!school_year) {
                return res.status(400).json({ message: "L'année scolaire est requise." });
            }
            let connection;
            try {
                connection = await pool.getConnection();
                // Récupérer la classe de l'année précédente
                const [prevEnroll] = await connection.query(
                    'SELECT e.class_id FROM enrollments e WHERE e.student_id = ? AND e.school_year = ? AND e.status = "active"', [id, school_year]
                );
                let previousClassId = null;
                let previousIsAssigned = null;
                if (prevEnroll.length > 0) {
                    previousClassId = prevEnroll[0].class_id;
                }

                // Récupérer le statut d'affectation depuis student_assignments
                const [assignmentRows] = await connection.query(
                    'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [id, school_year]
                );
                previousIsAssigned = assignmentRows.length > 0 ? assignmentRows[0].is_assigned : 0;
                const summaryPreviousYear = await getStudentFinancialSummary(connection, id, previousClassId, school_year, previousIsAssigned);
                res.json(summaryPreviousYear);
            } catch (error) {
                if (connection) connection.release();
                res.status(500).json({ message: error.message });
            } finally {
                if (connection) connection.release();
            }
        },

        // Obtenir les statistiques de classe pour un trimestre
        getClassStatistics: async(req, res) => {
            const { class_id, semester, school_year } = req.query;

            console.log('[STATISTIQUES CLASSE] Début de la récupération des statistiques');
            console.log('[STATISTIQUES CLASSE] Paramètres reçus:', { class_id, semester, school_year });

            if (!class_id || !semester) {
                console.error('[STATISTIQUES CLASSE] Paramètres manquants:', { class_id, semester });
                return res.status(400).json({ message: "L'ID de la classe et le trimestre sont requis." });
            }

            // Vérifier si l'utilisateur connecté est un étudiant et s'il essaie d'accéder à sa propre classe
            if (req.user.role === 'student') {
                try {
                    // Récupérer la classe de l'étudiant connecté
                    const [currentStudent] = await pool.query(`
                    SELECT e.class_id 
                    FROM students s
                    JOIN enrollments e ON s.id = e.student_id
                    WHERE s.user_id = ? AND e.status = 'active'
                    ${school_year ? 'AND e.school_year = ?' : ''}
                `, school_year ? [req.user.id, school_year] : [req.user.id]);

                    if (currentStudent.length === 0) {
                        return res.status(404).json({ message: 'Étudiant non trouvé ou non inscrit' });
                    }

                    // Vérifier si l'étudiant essaie d'accéder aux statistiques de sa propre classe
                    if (currentStudent[0].class_id != class_id) {
                        return res.status(403).json({ message: 'Accès non autorisé' });
                    }
                } catch (error) {
                    console.error('[STATISTIQUES CLASSE] Erreur lors de la vérification des permissions:', error);
                    return res.status(500).json({ message: 'Erreur lors de la vérification des permissions' });
                }
            }

            try {
                // DEBUG: Vérifier les données de la base
                console.log('[STATISTIQUES CLASSE] === DÉBOGAGE BASE DE DONNÉES ===');

                // Vérifier les classes
                const [allClasses] = await pool.query('SELECT id, name FROM classes LIMIT 5');
                console.log('[STATISTIQUES CLASSE] Classes disponibles:', allClasses);

                // Vérifier les trimestres
                const [allTrimesters] = await pool.query('SELECT * FROM trimesters LIMIT 5');
                console.log('[STATISTIQUES CLASSE] Trimestres disponibles:', allTrimesters);

                // Vérifier les notes pour cette classe
                const [gradesForClass] = await pool.query(`
                SELECT COUNT(*) as total, 
                       COUNT(CASE WHEN is_published = 1 THEN 1 END) as published,
                       COUNT(CASE WHEN is_published = 0 THEN 1 END) as unpublished
                FROM grades 
                WHERE class_id = ?
            `, [class_id]);
                console.log('[STATISTIQUES CLASSE] Notes pour la classe:', gradesForClass[0]);

                // Vérifier les inscriptions
                const [enrollmentsForClass] = await pool.query(`
                SELECT COUNT(*) as total,
                       COUNT(CASE WHEN status = 'active' THEN 1 END) as active
                FROM enrollments 
                WHERE class_id = ?
            `, [class_id]);
                console.log('[STATISTIQUES CLASSE] Inscriptions pour la classe:', enrollmentsForClass[0]);

                console.log('[STATISTIQUES CLASSE] === FIN DÉBOGAGE ===');
                // Vérifier que la classe existe
                const [classExists] = await pool.query('SELECT id, name FROM classes WHERE id = ?', [class_id]);
                if (classExists.length === 0) {
                    console.error('[STATISTIQUES CLASSE] Classe non trouvée:', class_id);
                    return res.status(404).json({ message: "Classe non trouvée." });
                }
                console.log('[STATISTIQUES CLASSE] Classe trouvée:', classExists[0].name);

                // Vérifier qu'il y a des élèves inscrits dans cette classe
                const [enrolledStudents] = await pool.query(`
                SELECT COUNT(DISTINCT e.student_id) as total_students
                FROM enrollments e
                WHERE e.class_id = ? AND e.status = 'active'
                ${school_year ? 'AND e.school_year = ?' : ''}
            `, school_year ? [class_id, school_year] : [class_id]);

                const totalStudents = enrolledStudents[0].total_students;
                console.log('[STATISTIQUES CLASSE] Nombre d\'élèves inscrits dans la classe:', totalStudents);

                if (totalStudents === 0) {
                    console.log('[STATISTIQUES CLASSE] Aucun élève inscrit dans la classe');
                    return res.json({
                        plusForteMoyenne: 'N/A',
                        plusFaibleMoyenne: 'N/A',
                        moyenneClasse: 'N/A',
                        totalEleves: 0,
                        message: 'Aucun élève inscrit dans cette classe'
                    });
                }

                // Normaliser le nom du trimestre pour gérer toutes les variations possibles
                // (\"1er trimestre\", \"trimestre 1\", \"TRIMESTRE 1\", etc.)
                const semesterLower = String(semester).toLowerCase().replace(/\s+/g, ' ').trim();
                let normalizedSemester = semester;
                if (semesterLower === '1er trimestre' || semesterLower === 'trimestre 1') {
                    normalizedSemester = 'TRIMESTRE 1';
                } else if (semesterLower === '2e trimestre' || semesterLower === '2 ème trimestre' || semesterLower === 'trimestre 2') {
                    normalizedSemester = 'TRIMESTRE 2';
                } else if (semesterLower === '3e trimestre' || semesterLower === '3 ème trimestre' || semesterLower === 'trimestre 3') {
                    normalizedSemester = 'TRIMESTRE 3';
                }

                console.log('[STATISTIQUES CLASSE] Trimestre original:', semester);
                console.log('[STATISTIQUES CLASSE] Trimestre normalisé (canonique):', normalizedSemester);

                // Vérifier qu'il y a des notes publiées pour ce trimestre
                const [notesCount] = await pool.query(`
                SELECT COUNT(*) as total_notes
                FROM grades g
                WHERE g.class_id = ? 
                AND LOWER(TRIM(g.semester)) = LOWER(TRIM(?))
                AND g.is_published = 1
                ${school_year ? 'AND g.school_year = ?' : ''}
            `, school_year ? [class_id, normalizedSemester, school_year] : [class_id, normalizedSemester]);

                console.log('[STATISTIQUES CLASSE] Nombre de notes publiées pour le trimestre:', notesCount[0].total_notes);

                // DEBUG: Vérifier les trimestres disponibles dans les notes
                const [availableSemesters] = await pool.query(`
                SELECT DISTINCT semester, COUNT(*) as count
                FROM grades g
                WHERE g.class_id = ? AND g.is_published = 1
                ${school_year ? 'AND g.school_year = ?' : ''}
                GROUP BY semester
            `, school_year ? [class_id, school_year] : [class_id]);
                console.log('[STATISTIQUES CLASSE] Trimestres disponibles dans les notes:', availableSemesters);

                if (notesCount[0].total_notes === 0) {
                    console.log('[STATISTIQUES CLASSE] Aucune note publiée pour ce trimestre');
                    return res.json({
                        plusForteMoyenne: 'N/A',
                        plusFaibleMoyenne: 'N/A',
                        moyenneClasse: 'N/A',
                        totalEleves: totalStudents,
                        message: 'Aucune note publiée pour ce trimestre'
                    });
                }

                // 1. Calculer la moyenne trimestrielle pour chaque élève de la classe
                let query = `
                SELECT 
                    g.student_id,
                    s.first_name,
                    s.last_name,
                    COUNT(DISTINCT g.subject_id) as nombre_matieres,
                    CAST(SUM(moyenne_matiere * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne,
                    g.school_year,
                    g.semester
                FROM (
                    SELECT 
                        g.student_id,
                        g.subject_id,
                        g.class_id,
                        g.semester,
                        g.school_year,
                        AVG(g.grade) as moyenne_matiere
                    FROM grades g
                    WHERE g.class_id = ? 
                    AND LOWER(TRIM(g.semester)) = LOWER(TRIM(?))
                    AND g.is_published = 1
                    AND g.school_year = ?
                    GROUP BY g.student_id, g.subject_id, g.class_id, g.semester, g.school_year
                ) g
                JOIN students s ON g.student_id = s.id
                JOIN enrollments e ON s.id = e.student_id AND e.class_id = g.class_id AND e.status = 'active'
                LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
                WHERE g.class_id = ? 
                AND LOWER(TRIM(g.semester)) = LOWER(TRIM(?))
                AND g.school_year = ?
            `;
                // Déterminer l'année scolaire à utiliser
                const yearToUse = school_year || require('../config/schoolYear').getCurrentSchoolYear();
                const params = [class_id, normalizedSemester, yearToUse, class_id, normalizedSemester, yearToUse];

                // Ajouter le filtre d'année scolaire pour les inscriptions
                query += ' AND e.school_year = ?';
                params.push(yearToUse);

                console.log('[STATISTIQUES CLASSE] Année scolaire utilisée:', yearToUse);

                query += ' GROUP BY g.student_id HAVING COUNT(DISTINCT g.subject_id) > 0 ORDER BY moyenne DESC';

                console.log('[STATISTIQUES CLASSE] Requête SQL:', query);
                console.log('[STATISTIQUES CLASSE] Paramètres:', params);

                const [studentAverages] = await pool.query(query, params);

                console.log('[STATISTIQUES CLASSE] Résultats bruts:', studentAverages);

                // Log détaillé de chaque élève avec ses données
                console.log('[STATISTIQUES CLASSE] === DÉTAILS PAR ÉLÈVE ===');
                studentAverages.forEach((student, index) => {
                    console.log(`[STATISTIQUES CLASSE] Élève ${index + 1}:`);
                    console.log(`  - ID: ${student.student_id}`);
                    console.log(`  - Nom: ${student.first_name} ${student.last_name}`);
                    console.log(`  - Nombre de matières: ${student.nombre_matieres}`);
                    console.log(`  - Moyenne: ${student.moyenne}`);
                    console.log(`  - Année scolaire: ${student.school_year}`);
                    console.log(`  - Trimestre: ${student.semester}`);
                });
                console.log('[STATISTIQUES CLASSE] === FIN DÉTAILS ===');

                if (studentAverages.length === 0) {
                    console.log('[STATISTIQUES CLASSE] Aucune moyenne calculée');
                    return res.json({
                        plusForteMoyenne: 'N/A',
                        plusFaibleMoyenne: 'N/A',
                        moyenneClasse: 'N/A',
                        totalEleves: totalStudents,
                        message: 'Aucune moyenne calculée pour ce trimestre'
                    });
                }

                // 2. Calculer les statistiques avec vérifications
                console.log('[STATISTIQUES CLASSE] === DÉTAILS DES MOYENNES ===');
                const moyennes = studentAverages
                    .map(row => {
                        const moy = Number(row.moyenne);
                        console.log(`[STATISTIQUES CLASSE] Élève ${row.first_name} ${row.last_name}:`);
                        console.log(`  - ID: ${row.student_id}`);
                        console.log(`  - Nombre de matières: ${row.nombre_matieres}`);
                        console.log(`  - Moyenne brute: ${row.moyenne}`);
                        console.log(`  - Moyenne convertie: ${moy}`);
                        console.log(`  - Année scolaire: ${row.school_year}`);
                        console.log(`  - Trimestre: ${row.semester}`);
                        return moy;
                    })
                    .filter(moy => !isNaN(moy) && moy >= 0 && moy <= 20);

                console.log('[STATISTIQUES CLASSE] Moyennes valides:', moyennes);

                if (moyennes.length === 0) {
                    console.log('[STATISTIQUES CLASSE] Aucune moyenne valide trouvée');
                    return res.json({
                        plusForteMoyenne: 'N/A',
                        plusFaibleMoyenne: 'N/A',
                        moyenneClasse: 'N/A',
                        totalEleves: totalStudents,
                        message: 'Aucune moyenne valide calculée'
                    });
                }

                const plusForteMoyenne = Math.max(...moyennes);
                const plusFaibleMoyenne = Math.min(...moyennes);
                const moyenneClasse = moyennes.reduce((sum, moy) => sum + moy, 0) / moyennes.length;

                console.log('[STATISTIQUES CLASSE] Calculs finaux:', {
                    plusForteMoyenne,
                    plusFaibleMoyenne,
                    moyenneClasse,
                    nombreEleves: moyennes.length
                });

                // 3. Formater les résultats
                const formatMoyenne = (moyenne) => {
                    if (isNaN(moyenne) || moyenne < 0 || moyenne > 20) {
                        return 'N/A';
                    }
                    return moyenne.toFixed(2).replace('.', ',') + '/20';
                };

                const result = {
                    plusForteMoyenne: formatMoyenne(plusForteMoyenne),
                    plusFaibleMoyenne: formatMoyenne(plusFaibleMoyenne),
                    moyenneClasse: formatMoyenne(moyenneClasse),
                    // Utiliser le nombre total d'élèves inscrits dans la classe,
                    // et pas uniquement ceux pour lesquels une moyenne valide a été calculée.
                    totalEleves: totalStudents,
                    details: {
                        plusForteEleve: studentAverages[0] ? `${studentAverages[0].first_name} ${studentAverages[0].last_name}` : 'N/A',
                        plusFaibleEleve: studentAverages[studentAverages.length - 1] ? `${studentAverages[studentAverages.length - 1].first_name} ${studentAverages[studentAverages.length - 1].last_name}` : 'N/A'
                    }
                };

                console.log('[STATISTIQUES CLASSE] Résultat final:', result);
                res.json(result);

            } catch (error) {
                console.error('[STATISTIQUES CLASSE] Erreur lors du calcul des statistiques de classe:', error);
                console.error('[STATISTIQUES CLASSE] Stack trace:', error.stack);
                res.status(500).json({
                    message: 'Erreur lors du calcul des statistiques de classe',
                    details: error.message
                });
            }
        },

        // Obtenir l'effectif de la classe d'un étudiant
        getStudentClassEffectif: async(req, res) => {
            try {
                const { id } = req.params;
                const { school_year } = req.query;
                const selectedSchoolYear = school_year || getCurrentSchoolYear();




                // Vérifier que l'utilisateur a accès à cet étudiant
                if (req.user.role === 'parent') {
                    // Vérifier que l'étudiant appartient au parent connecté
                    const [studentCheck] = await pool.query(
                        'SELECT id FROM students WHERE id = ? AND parent_code = ?', [id, req.user.parent_code]
                    );
                    if (studentCheck.length === 0) {
                        return res.status(403).json({ message: "Accès non autorisé à cet étudiant." });
                    }
                } else if (req.user.role === 'student') {
                    // Vérifier que l'étudiant connecté essaie d'accéder à ses propres données
                    const [currentStudent] = await pool.query(
                        'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                    );

                    if (currentStudent.length === 0) {
                        return res.status(404).json({ message: 'Étudiant non trouvé' });
                    }

                    // Vérifier si l'étudiant essaie d'accéder à ses propres données
                    if (currentStudent[0].id != id) {
                        return res.status(403).json({ message: 'Accès non autorisé' });
                    }
                }

                // Récupérer la classe de l'étudiant pour l'année scolaire
                const [enrollment] = await pool.query(
                    'SELECT class_id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = "active"', [id, selectedSchoolYear]
                );

                if (enrollment.length === 0) {
                    return res.json({
                        student_id: id,
                        class_id: null,
                        effectif: 0,
                        school_year: selectedSchoolYear,
                        message: "L'étudiant n'est inscrit dans aucune classe pour cette année scolaire"
                    });
                }

                const classId = enrollment[0].class_id;

                // Compter l'effectif de la classe
                const [effectifResult] = await pool.query(
                    'SELECT COUNT(DISTINCT e.student_id) as effectif FROM enrollments e WHERE e.class_id = ? AND e.status = "active" AND e.school_year = ?', [classId, selectedSchoolYear]
                );

                const effectif = effectifResult[0].effectif;

                const response = {
                    student_id: id,
                    class_id: classId,
                    effectif: effectif,
                    school_year: selectedSchoolYear
                };

                res.json(response);

            } catch (error) {
                console.error('Erreur lors de la récupération de l\'effectif de la classe:', error);
                res.status(500).json({
                    message: 'Erreur lors de la récupération de l\'effectif de la classe',
                    details: error.message
                });
            }
        },

        // Obtenir l'effectif de la classe d'un étudiant (version directe avec requête SQL optimisée)
        getStudentClassEffectifDirect: async(req, res) => {
            try {
                const { id } = req.params;
                const { school_year } = req.query;
                const selectedSchoolYear = school_year || getCurrentSchoolYear();



                // Vérifier que l'utilisateur a accès à cet étudiant
                if (req.user.role === 'parent') {
                    const [studentCheck] = await pool.query(
                        'SELECT id FROM students WHERE id = ? AND parent_code = ?', [id, req.user.parent_code]
                    );
                    if (studentCheck.length === 0) {
                        return res.status(403).json({ message: "Accès non autorisé à cet étudiant." });
                    }
                } else if (req.user.role === 'student') {
                    const [currentStudent] = await pool.query(
                        'SELECT id FROM students WHERE user_id = ?', [req.user.id]
                    );
                    if (currentStudent.length === 0 || currentStudent[0].id != id) {
                        return res.status(403).json({ message: 'Accès non autorisé' });
                    }
                }

                // Requête SQL directe pour récupérer l'effectif
                const query = `
                    SELECT 
                        e.student_id,
                        e.class_id,
                        COUNT(DISTINCT e2.student_id) as effectif,
                        e.school_year
                    FROM enrollments e
                    LEFT JOIN enrollments e2 ON e.class_id = e2.class_id 
                        AND e2.school_year = ? 
                        AND e2.status = 'active'
                    WHERE e.student_id = ? 
                        AND e.school_year = ? 
                        AND e.status = 'active'
                    GROUP BY e.student_id, e.class_id, e.school_year
                `;

                const [result] = await pool.query(query, [selectedSchoolYear, id, selectedSchoolYear]);

                if (result.length === 0) {
                    return res.json({
                        student_id: id,
                        class_id: null,
                        effectif: 0,
                        school_year: selectedSchoolYear,
                        message: "L'étudiant n'est inscrit dans aucune classe pour cette année scolaire"
                    });
                }

                const effectifData = result[0];

                res.json({
                    student_id: effectifData.student_id,
                    class_id: effectifData.class_id,
                    effectif: effectifData.effectif,
                    school_year: effectifData.school_year
                });

            } catch (error) {
                console.error('[EFFECTIF DIRECT] Erreur lors de la récupération de l\'effectif:', error);
                res.status(500).json({
                    message: 'Erreur lors de la récupération de l\'effectif de la classe',
                    details: error.message
                });
            }
        },

        // Obtenir les inscriptions effectuées par un utilisateur spécifique
        getEnrollmentsByUser: async(req, res) => {
            try {
                const userId = req.params.userId;
                const schoolYear = req.query.school_year || '2024-2025'; // Valeur par défaut

                const [enrollments] = await pool.query(`
                SELECT e.*, s.first_name, s.last_name, c.name as class_name,
                       CONCAT(s.first_name, ' ', s.last_name) as student_name
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                LEFT JOIN classes c ON e.class_id = c.id
                WHERE e.created_by = ? AND e.school_year = ?
                ORDER BY e.enrollment_date DESC
            `, [userId, schoolYear]);

                res.json(enrollments);
            } catch (error) {
                console.error('[ERROR] getEnrollmentsByUser:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir toutes les inscriptions avec informations utilisateur pour statistiques
        getAllEnrollmentsForStats: async(req, res) => {
            try {
                const schoolYear = req.query.school_year || '2024-2025'; // Valeur par défaut

                const query = `
                SELECT e.*, s.first_name, s.last_name, c.name as class_name,
                       u.first_name as user_first_name, u.last_name as user_last_name
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN users u ON e.created_by = u.id
                WHERE e.school_year = ?
                ORDER BY e.enrollment_date DESC
            `;
                const [enrollments] = await pool.query(query, [schoolYear]);
                res.json(enrollments);
            } catch (error) {
                console.error('[ERROR] getAllEnrollmentsForStats:', error);
                res.status(500).json({ message: error.message });
            }
        },

        // Récupérer les informations du parent connecté
        getParentInfo: async(req, res) => {
            try {
                const { school_year } = req.query;
                const parentCode = req.user.parent_code;

                console.log(`[PARENT] Récupération des informations du parent avec code ${parentCode} pour l'année ${school_year}`);
                console.log(`[PARENT] req.user:`, req.user);
                console.log(`[PARENT] req.user.parent_code:`, req.user.parent_code);

                if (!parentCode) {
                    console.log(`[PARENT] Code parent manquant. Token complet:`, req.user);
                    return res.status(400).json({ message: 'Code parent manquant dans le token' });
                }

                // Test simple pour voir si la requête fonctionne
                const [testRows] = await pool.execute(
                    `SELECT COUNT(*) as count FROM students WHERE parent_code = ?`, [parentCode]
                );
                console.log(`[PARENT] Nombre d'étudiants trouvés avec ce parent_code:`, testRows[0].count);

                // Récupérer les informations du parent depuis la table students
                const [parentRows] = await pool.execute(
                    `SELECT DISTINCT 
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_email,
                    s.parent_phone,
                    s.parent_contact
                FROM students s
                WHERE s.parent_code = ?`, [parentCode]
                );

                console.log(`[PARENT] Informations parent trouvées:`, parentRows);

                if (parentRows.length === 0) {
                    return res.status(404).json({ message: 'Parent non trouvé' });
                }

                const parent = parentRows[0];

                // Récupérer tous les enfants du parent avec leurs inscriptions (actives ou non)
                const [childrenRows] = await pool.execute(
                    `SELECT 
                    s.id,
                    s.first_name,
                    s.last_name,
                    s.registration_number,
                    s.date_of_birth,
                    s.gender,
                    s.nationality,
                    s.birth_place,
                    c.name as class_name,
                    c.id as class_id,
                    e.school_year,
                    e.enrollment_date,
                    e.status as enrollment_status,
                    CASE 
                        WHEN e.school_year = ? THEN 'current_year'
                        WHEN e.school_year IS NOT NULL THEN 'previous_year'
                        ELSE 'no_enrollment'
                    END as enrollment_type
                FROM students s
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                LEFT JOIN classes c ON e.class_id = c.id
                WHERE s.parent_code = ?
                ORDER BY s.first_name, s.last_name`, [school_year, parentCode]
                );

                console.log(`[PARENT] Enfants trouvés pour l'année ${school_year}:`, childrenRows);

                // Vérifier s'il y a des enfants pour ce parent
                if (childrenRows.length === 0) {
                    console.log(`[PARENT] Aucun enfant trouvé pour ce parent`);
                    const response = {
                        parent: {
                            firstName: parent.parent_first_name,
                            lastName: parent.parent_last_name,
                            email: parent.parent_email,
                            phone: parent.parent_phone,
                            contact: parent.parent_contact
                        },
                        children: [],
                        message: 'Aucun enfant trouvé pour ce compte parent',
                        hasChildren: false
                    };
                    return res.json(response);
                }

                // Séparer les enfants par type d'inscription
                const currentYearChildren = childrenRows.filter(child => child.enrollment_type === 'current_year');
                const previousYearChildren = childrenRows.filter(child => child.enrollment_type === 'previous_year');
                const noEnrollmentChildren = childrenRows.filter(child => child.enrollment_type === 'no_enrollment');

                console.log(`[PARENT] Enfants année courante: ${currentYearChildren.length}`);
                console.log(`[PARENT] Enfants année précédente: ${previousYearChildren.length}`);
                console.log(`[PARENT] Enfants sans inscription: ${noEnrollmentChildren.length}`);

                const response = {
                    parent: {
                        firstName: parent.parent_first_name,
                        lastName: parent.parent_last_name,
                        email: parent.parent_email,
                        phone: parent.parent_phone,
                        contact: parent.parent_contact
                    },
                    children: childrenRows.map(child => ({
                        id: child.id,
                        firstName: child.first_name,
                        lastName: child.last_name,
                        registrationNumber: child.registration_number,
                        dateOfBirth: child.date_of_birth,
                        gender: child.gender,
                        nationality: child.nationality,
                        birthPlace: child.birth_place,
                        className: child.class_name,
                        classId: child.class_id,
                        schoolYear: child.school_year,
                        enrollmentDate: child.enrollment_date,
                        enrollmentStatus: child.enrollment_status,
                        enrollmentType: child.enrollment_type
                    })),
                    hasChildren: true,
                    summary: {
                        currentYear: currentYearChildren.length,
                        previousYear: previousYearChildren.length,
                        noEnrollment: noEnrollmentChildren.length,
                        total: childrenRows.length
                    },
                    message: currentYearChildren.length > 0 ?
                        `${currentYearChildren.length} enfant(s) inscrit(s) pour l'année ${school_year}` : `Aucun enfant inscrit pour l'année ${school_year}, mais ${previousYearChildren.length} enfant(s) trouvé(s) pour les années précédentes`
                };

                console.log(`[PARENT] Informations récupérées avec succès pour le parent ${parentCode}`);
                res.json(response);

            } catch (error) {
                console.error('[PARENT] Erreur lors de la récupération des informations du parent:', error);
                console.error('[PARENT] Stack trace:', error.stack);
                res.status(500).json({ message: 'Erreur lors de la récupération des informations du parent', error: error.message });
            }
        },

        // Récupérer les enfants du parent
        getParentChildren: async(req, res) => {
            try {
                const { school_year } = req.query;
                const parentCode = req.user.parent_code;

                console.log(`[PARENT] Récupération des enfants du parent ${parentCode} pour l'année ${school_year}`);
                console.log(`[PARENT] req.user:`, req.user);
                console.log(`[PARENT] req.user.parent_code:`, req.user.parent_code);

                if (!parentCode) {
                    console.log(`[PARENT] Code parent manquant. Token complet:`, req.user);
                    return res.status(400).json({ message: 'Code parent manquant dans le token' });
                }

                // Test simple pour voir si la requête fonctionne
                const [testRows] = await pool.execute(
                    `SELECT COUNT(*) as count FROM students WHERE parent_code = ?`, [parentCode]
                );
                console.log(`[PARENT] Nombre d'étudiants trouvés avec ce parent_code:`, testRows[0].count);

                const [childrenRows] = await pool.execute(
                    `SELECT 
                    s.id,
                    s.first_name,
                    s.last_name,
                    s.registration_number,
                    s.date_of_birth,
                    s.gender,
                    s.nationality,
                    s.birth_place,
                    c.name as class_name,
                    c.id as class_id,
                    e.school_year,
                    e.enrollment_date,
                    e.status as enrollment_status,
                    CASE 
                        WHEN e.school_year = ? THEN 'current_year'
                        WHEN e.school_year IS NOT NULL THEN 'previous_year'
                        ELSE 'no_enrollment'
                    END as enrollment_type
                FROM students s
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                LEFT JOIN classes c ON e.class_id = c.id
                WHERE s.parent_code = ?
                ORDER BY s.first_name, s.last_name`, [school_year, parentCode]
                );

                console.log(`[PARENT] Enfants trouvés:`, childrenRows);

                const children = childrenRows.map(child => ({
                    id: child.id,
                    firstName: child.first_name,
                    lastName: child.last_name,
                    registrationNumber: child.registration_number,
                    dateOfBirth: child.date_of_birth,
                    gender: child.gender,
                    nationality: child.nationality,
                    birthPlace: child.birth_place,
                    className: child.class_name,
                    classId: child.class_id,
                    schoolYear: child.school_year,
                    enrollmentDate: child.enrollment_date,
                    enrollmentStatus: child.enrollment_status,
                    enrollmentType: child.enrollment_type
                }));

                // Séparer les enfants par type d'inscription
                const currentYearChildren = children.filter(child => child.enrollmentType === 'current_year');
                const previousYearChildren = children.filter(child => child.enrollmentType === 'previous_year');
                const noEnrollmentChildren = children.filter(child => child.enrollmentType === 'no_enrollment');

                console.log(`[PARENT] Enfants année courante: ${currentYearChildren.length}`);
                console.log(`[PARENT] Enfants année précédente: ${previousYearChildren.length}`);
                console.log(`[PARENT] Enfants sans inscription: ${noEnrollmentChildren.length}`);

                console.log(`[PARENT] ${children.length} enfants récupérés pour le parent ${parentCode}`);
                res.json(children);

            } catch (error) {
                console.error('[PARENT] Erreur lors de la récupération des enfants:', error);
                console.error('[PARENT] Stack trace:', error.stack);
                res.status(500).json({ message: 'Erreur lors de la récupération des enfants', error: error.message });
            }
        },

        // Générer un reçu d'inscription en HTML
        generateEnrollmentReceipt: async(req, res) => {
                try {
                    const { enrollmentId } = req.params;

                    if (!enrollmentId || isNaN(Number(enrollmentId))) {
                        return res.status(400).json({ message: 'ID d\'inscription invalide' });
                    }

                    // Récupérer les détails de l'inscription
                    const [enrollments] = await pool.query(`
                SELECT 
                    e.*,
                    s.first_name,
                    s.last_name,
                    s.registration_number,
                    s.student_code,
                    s.parent_code,
                    s.date_of_birth,
                    s.gender,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone,
                    s.parent_email,
                    c.name as class_name,
                    l.amount as class_amount,
                    l.amount_non_assigned as class_amount_non_assigned,
                    u.first_name as user_first_name,
                    u.last_name as user_last_name,
                    u.role as user_role
                FROM enrollments e
                JOIN students s ON e.student_id = s.id
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                LEFT JOIN users u ON e.created_by = u.id
                WHERE e.id = ?
            `, [enrollmentId]);

                    if (enrollments.length === 0) {
                        return res.status(404).json({ message: 'Inscription non trouvée' });
                    }

                    const enrollment = enrollments[0];
                    const isAssigned = enrollment.is_assigned === 1;
                    // CORRECTION: Utiliser la scolarité réelle au lieu des frais d'inscription
                    // Récupérer la scolarité depuis la table levels
                    const [levelInfo] = await pool.query(`
            SELECT l.amount, l.amount_non_assigned 
            FROM classes c 
            JOIN levels l ON c.level_id = l.id 
            WHERE c.id = ?
        `, [enrollment.class_id]);

                    const tuitionFee = isAssigned ?
                        (levelInfo[0] && levelInfo[0].amount || 0) :
                        (levelInfo[0] && levelInfo[0].amount_non_assigned || 0);

                    // Récupérer les réductions actives
                    const [discounts] = await pool.query(`
                SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                FROM student_discounts sd
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                WHERE sd.student_id = ? 
                  AND sd.is_active = TRUE 
                  AND sd.approved_by IS NOT NULL
                  AND (sd.school_year IS NULL OR sd.school_year = ?)
            `, [enrollment.student_id, enrollment.school_year]);

                    let totalDiscounts = 0;
                    discounts.forEach(discount => {
                        // TOUJOURS utiliser le montant saisi, peu importe le type de réduction
                        totalDiscounts += Number(discount.amount) || 0;
                    });
                    totalDiscounts = Math.round(totalDiscounts * 100) / 100;

                    // Calculer le montant total dû
                    const montantTotalDu = Math.max(0, tuitionFee - totalDiscounts);

                    // Générer le reçu en HTML
                    const receiptHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reçu d'Inscription - ${enrollment.first_name} ${enrollment.last_name}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 10px;
            background-color: #f5f5f5;
        }
        .receipt-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #1976d2;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        .logo-container {
            margin-bottom: 10px;
        }
        .logo {
            max-width: 100px;
            max-height: 60px;
            object-fit: contain;
        }
        .school-name {
            font-size: 20px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 3px;
        }
        .receipt-title {
            font-size: 16px;
            color: #333;
            margin-bottom: 8px;
        }
        .receipt-number {
            font-size: 14px;
            color: #666;
        }
        .student-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-section {
            background: #f8f9fa;
            padding: 12px;
            border-radius: 6px;
            border-left: 3px solid #1976d2;
        }
        .info-title {
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 8px;
            font-size: 12px;
            text-transform: uppercase;
        }
        .info-content {
            color: #333;
            font-size: 14px;
            line-height: 1.3;
        }
        .financial-summary {
            background: #e3f2fd;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 20px;
        }
        .financial-title {
            font-size: 16px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 12px;
            text-align: center;
        }
        .financial-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 6px 0;
            border-bottom: 1px solid #e0e0e0;
            font-size: 14px;
        }
        .financial-row:last-child {
            border-bottom: none;
            font-weight: bold;
            font-size: 16px;
            color: #1976d2;
        }
        .amount {
            font-weight: bold;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        .signature-box {
            text-align: center;
            width: 45%;
        }
        .signature-line {
            border-top: 2px solid #333;
            margin-top: 30px;
            padding-top: 8px;
            font-size: 12px;
        }
        .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1976d2;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        }
        @media print {
            .print-button {
                display: none;
            }
            body {
                background: white;
                padding: 0;
                margin: 0;
            }
            .receipt-container {
                box-shadow: none;
                border: 1px solid #ccc;
                padding: 15px;
                margin: 0;
                max-width: none;
            }
            .header {
                padding-bottom: 10px;
                margin-bottom: 15px;
            }
            .student-info {
                gap: 10px;
                margin-bottom: 15px;
            }
            .info-section {
                padding: 8px;
            }
            .financial-summary {
                padding: 12px;
                margin-bottom: 15px;
            }
            .footer {
                margin-top: 15px;
            }
            .signature-section {
                margin-top: 20px;
            }
        }
    </style>
</head>
<body>
    <button class="print-button" onclick="window.print()">Imprimer</button>
    
    <div class="receipt-container">
        <div class="header">
            <div class="logo-container">
                <img src="http://localhost:3000/2ISE.jpg" alt="Logo de l'établissement" class="logo">
            </div>
            <div class="school-name">ÉTABLISSEMENT SCOLAIRE</div>
            <div class="receipt-title">REÇU D'INSCRIPTION</div>
            <div class="receipt-number">N° INS-${enrollment.id} - ${new Date(enrollment.enrollment_date).toLocaleDateString('fr-FR')}</div>
        </div>

        <div class="student-info">
            <div class="info-section">
                <div class="info-title">Informations de l'Élève</div>
                <div class="info-content">
                    <strong>Nom complet:</strong> ${enrollment.first_name} ${enrollment.last_name}<br>
                    <strong>Matricule:</strong> ${enrollment.registration_number}<br>
                    <strong>Code élève:</strong> ${enrollment.student_code || 'Non généré'}<br>
                    <strong>Date de naissance:</strong> ${new Date(enrollment.date_of_birth).toLocaleDateString('fr-FR')}<br>
                    <strong>Genre:</strong> ${enrollment.gender === 'M' ? 'Masculin' : 'Féminin'}<br>
                    <strong>Classe:</strong> ${enrollment.class_name}<br>
                    <strong>Année scolaire:</strong> ${enrollment.school_year}
                </div>
            </div>

            <div class="info-section">
                <div class="info-title">Informations des Parents</div>
                <div class="info-content">
                    <strong>Père:</strong> ${enrollment.parent_first_name || 'Non renseigné'}<br>
                    <strong>Mère:</strong> ${enrollment.parent_last_name || 'Non renseigné'}<br>
                    <strong>Code parent:</strong> ${enrollment.parent_code || 'Non généré'}<br>
                    <strong>Téléphone:</strong> ${enrollment.parent_phone || 'Non renseigné'}<br>
                    <strong>Email:</strong> ${enrollment.parent_email || 'Non renseigné'}
                </div>
            </div>
        </div>

        <div class="financial-summary">
            <div class="financial-title">RÉSUMÉ FINANCIER</div>
            
            <div class="financial-row">
                <span>Montant de la scolarité:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(tuitionFee)} FCFA</span>
            </div>
            
            ${totalDiscounts > 0 ? `
            <div class="financial-row">
                <span>Total des réductions:</span>
                <span class="amount">- ${new Intl.NumberFormat('fr-FR').format(totalDiscounts)} FCFA</span>
            </div>
            ` : ''}
            
            <div class="financial-row">
                <span>Montant total dû:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montantTotalDu)} FCFA</span>
            </div>
        </div>

        <div class="footer">
            <p><strong>Statut de l'inscription:</strong> ${enrollment.status === 'active' ? 'Active' : enrollment.status}</p>
            <p><strong>Enregistré par:</strong> ${enrollment.user_first_name && enrollment.user_last_name ? `${enrollment.user_first_name} ${enrollment.user_last_name} (${enrollment.user_role})` : 'Utilisateur système'}</p>
            <p><strong>Date d'inscription:</strong> ${new Date(enrollment.enrollment_date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>

        <div class="signature-section">
            <div class="signature-box">
                <div class="signature-line">Signature des Parents</div>
            </div>
            <div class="signature-box">
                <div class="signature-line">Signature du Responsable</div>
            </div>
        </div>
    </div>
</body>
</html>`;

            res.json({
                success: true,
                html: receiptHtml,
                enrollment: {
                    id: enrollment.id,
                    student_name: `${enrollment.first_name} ${enrollment.last_name}`,
                    class_name: enrollment.class_name,
                    school_year: enrollment.school_year,
                    enrollment_date: enrollment.enrollment_date,
                    status: enrollment.status
                }
            });

        } catch (error) {
            console.error('Erreur lors de la génération du reçu d\'inscription:', error);
            res.status(500).json({ message: 'Erreur lors de la génération du reçu d\'inscription' });
        }
    },
};

module.exports = studentController;