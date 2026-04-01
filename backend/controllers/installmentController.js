const pool = require('../config/database');
const { getCurrentSchoolYear } = require('../config/schoolYear');
const nodemailer = require('nodemailer');

// Fonction utilitaire pour créer le statut d'affectation d'un étudiant
const createStudentAssignment = async(student_id, class_id, school_year, is_assigned = 0) => {
    try {
        // Insérer ou mettre à jour le statut d'affectation
        await pool.query(`
            INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_date, assigned_by)
            VALUES (?, ?, ?, NOW(), 1)
            ON DUPLICATE KEY UPDATE
                is_assigned = VALUES(is_assigned),
                assigned_date = NOW()
        `, [student_id, school_year, is_assigned]);

        console.log(`[DEBUG] Statut d'affectation créé pour l'étudiant ${student_id}: ${is_assigned ? 'assigned' : 'non_assigned'}`);
    } catch (error) {
        console.error(`[DEBUG] Erreur lors de la création du statut d'affectation:`, error);
        throw error;
    }
};

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

// Fonction utilitaire pour valider le type de paiement d'un étudiant
const validateStudentPaymentType = async(studentId, installmentId, schoolYear) => {
    try {
        // Récupérer le type de paiement de l'étudiant
        const [studentInfo] = await pool.query(`
            SELECT sa.is_assigned
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = e.school_year
            WHERE s.id = ? AND e.status = 'active' AND e.school_year = ?
        `, [studentId, schoolYear]);

        if (studentInfo.length === 0) {
            return { valid: false, error: 'Étudiant non trouvé' };
        }

        const studentPaymentType = studentInfo[0].is_assigned ? 'assigned' : 'non_assigned';

        // Récupérer le type de paiement du versement
        const [installmentInfo] = await pool.query(`
            SELECT payment_type
            FROM level_installments
            WHERE id = ?
        `, [installmentId]);

        if (installmentInfo.length === 0) {
            return { valid: false, error: 'Versement non trouvé' };
        }

        const installmentPaymentType = installmentInfo[0].payment_type;

        // Vérifier la correspondance
        const isValid = studentPaymentType === installmentPaymentType;

        return {
            valid: isValid,
            studentType: studentPaymentType,
            installmentType: installmentPaymentType,
            error: isValid ? null : `Type de paiement incorrect. Étudiant: ${studentPaymentType}, Versement: ${installmentPaymentType}`
        };
    } catch (error) {
        console.error('Erreur lors de la validation du type de paiement:', error);
        return { valid: false, error: 'Erreur lors de la validation' };
    }
};

// Fonction helper pour créer manuellement les soldes des versements
const createStudentInstallmentBalancesManually = async(student_id, class_id, school_year) => {
    try {
        console.log(`[DEBUG] Création des soldes pour l'étudiant ${student_id}, classe ${class_id}, année ${school_year}`);

        // Récupérer le statut d'affectation de l'étudiant depuis student_assignments
        const [studentInfo] = await pool.query(
            'SELECT COALESCE(is_assigned, 0) as is_assigned FROM student_assignments WHERE student_id = ? AND school_year COLLATE utf8mb4_general_ci = ?', [student_id, school_year]
        );

        // Si aucun statut trouvé, créer un statut par défaut (non_assigned)
        if (studentInfo.length === 0) {
            await pool.query(`
                INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_date, assigned_by)
                VALUES (?, ?, 0, NOW(), 1)
            `, [student_id, school_year]);
            console.log(`[DEBUG] Statut d'affectation par défaut créé pour l'étudiant ${student_id}`);
        }

        const isAssigned = studentInfo[0] ? studentInfo[0].is_assigned : 0;
        const paymentType = isAssigned ? 'assigned' : 'non_assigned';

        console.log(`[DEBUG] Type de paiement déterminé: ${paymentType} (is_assigned: ${isAssigned})`);

        // SUPPRIMER D'ABORD TOUS LES VERSEMENTS EXISTANTS POUR CET ÉTUDIANT
        const [deletedBalances] = await pool.query(`
            DELETE sib FROM student_installment_balances sib
            JOIN level_installments li ON sib.level_installment_id = li.id
            WHERE sib.student_id = ? AND sib.school_year COLLATE utf8mb4_general_ci = ?
        `, [student_id, school_year]);

        console.log(`[DEBUG] ${deletedBalances.affectedRows} soldes supprimés`);

        // SUPPRIMER TOUS LES PAIEMENTS EXISTANTS POUR CET ÉTUDIANT
        const [deletedPayments] = await pool.query(`
            DELETE ip FROM installment_payments ip
            JOIN level_installments li ON ip.level_installment_id = li.id
            WHERE ip.student_id = ? AND ip.school_year COLLATE utf8mb4_general_ci = ?
        `, [student_id, school_year]);

        console.log(`[DEBUG] ${deletedPayments.affectedRows} paiements de versements supprimés`);

        // Récupérer les versements du niveau de la classe selon le statut d'affectation
        const [levelInstallments] = await pool.query(`
            SELECT li.id, li.installment_number, li.due_date, li.payment_type, li.amount
            FROM level_installments li
            JOIN classes c ON li.level_id = c.level_id
            WHERE c.id = ? AND li.payment_type = ?
            ORDER BY li.installment_number
        `, [class_id, paymentType]);

        console.log(`[DEBUG] ${levelInstallments.length} versements trouvés pour le type ${paymentType}`);

        // Créer les nouveaux soldes
        for (const installment of levelInstallments) {
            if (installment.amount && installment.amount > 0) {
                await pool.query(`
                    INSERT INTO student_installment_balances (
                        student_id, level_installment_id, school_year, total_amount, 
                        amount_paid, balance, is_overdue, last_payment_date
                    ) VALUES (?, ?, ?, ?, 0, ?, 0, NULL)
                `, [
                    student_id,
                    installment.id,
                    school_year,
                    installment.amount,
                    installment.amount
                ]);

                console.log(`[DEBUG] Solde créé pour le versement ${installment.installment_number}: ${installment.amount} F CFA`);
            }
        }

        // Marquer les versements en retard
        const [overdueResult] = await pool.query(`
            UPDATE student_installment_balances sib
            JOIN level_installments li ON sib.level_installment_id = li.id
            SET sib.is_overdue = 1
            WHERE sib.student_id = ? AND sib.school_year COLLATE utf8mb4_general_ci = ?
            AND li.due_date < CURDATE() AND sib.balance > 0
        `, [student_id, school_year]);

        console.log(`[DEBUG] ${overdueResult.affectedRows} versements marqués en retard`);

        // Gérer le surplus des paiements existants
        const [payments] = await pool.query(`
            SELECT COALESCE(SUM(amount), 0) as total_payments
            FROM payments 
            WHERE student_id = ? AND school_year COLLATE utf8mb4_general_ci = ? AND status = 'completed'
        `, [student_id, school_year]);

        const totalPayments = payments[0].total_payments;

        if (totalPayments > 0) {
            // Récupérer les frais d'inscription
            const [levelInfo] = await pool.query(`
                SELECT CASE 
                    WHEN ? = 1 THEN l.registration_fee_assigned 
                    ELSE l.registration_fee_non_assigned 
                END as registration_fee
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                JOIN classes c ON e.class_id = c.id
                JOIN levels l ON c.level_id = l.id
                WHERE s.id = ? AND e.school_year COLLATE utf8mb4_general_ci = ?
            `, [isAssigned, student_id, school_year]);

            const registrationFee = levelInfo[0] ? levelInfo[0].registration_fee : 0;
            const surplus = totalPayments - registrationFee;

            console.log(`[DEBUG] Total paiements: ${totalPayments}, Frais inscription: ${registrationFee}, Surplus: ${surplus}`);

            if (surplus > 0 && levelInstallments.length > 0) {
                const firstInstallment = levelInstallments[0];

                // Supprimer tout ancien paiement de surplus pour éviter les doublons
                await pool.query(`
                    DELETE FROM installment_payments
                    WHERE student_id = ? AND school_year COLLATE utf8mb4_general_ci = ? AND description LIKE '%Surplus inscription%'
                `, [student_id, school_year]);

                // Insérer le paiement de surplus
                await pool.query(`
                    INSERT INTO installment_payments (
                        level_installment_id, student_id, amount_paid, payment_method, 
                        status, description, created_by, school_year
                    ) VALUES (?, ?, ?, 'cash', 'completed', ?, ?, ?)
                `, [
                    firstInstallment.id,
                    student_id,
                    surplus,
                    `Surplus inscription - ${surplus} F CFA`,
                    1,
                    school_year
                ]);

                // Mettre à jour le solde
                await pool.query(`
                    UPDATE student_installment_balances 
                    SET amount_paid = ?,
                        balance = total_amount - ?,
                        last_payment_date = NOW()
                    WHERE student_id = ? 
                    AND level_installment_id = ? 
                    AND school_year COLLATE utf8mb4_general_ci = ?
                `, [surplus, surplus, student_id, firstInstallment.id, school_year]);

                console.log(`[DEBUG] Surplus de ${surplus} F CFA appliqué au versement ${firstInstallment.installment_number}`);
            }
        }

        console.log(`[DEBUG] Soldes créés manuellement pour l'étudiant ${student_id} avec type ${paymentType}`);

        // Vérification finale
        const [finalCheck] = await pool.query(`
            SELECT COUNT(*) as count, li.payment_type
            FROM student_installment_balances sib
            JOIN level_installments li ON sib.level_installment_id = li.id
            WHERE sib.student_id = ? AND sib.school_year COLLATE utf8mb4_general_ci = ?
            GROUP BY li.payment_type
        `, [student_id, school_year]);

        console.log(`[DEBUG] Vérification finale:`, finalCheck);

        return {
            success: true,
            student_id: student_id,
            payment_type: paymentType,
            installments_created: levelInstallments.length,
            surplus_applied: totalPayments > 0 ? (totalPayments - (levelInfo[0] ? levelInfo[0].registration_fee : 0)) : 0
        };

    } catch (error) {
        console.error(`[DEBUG] Erreur lors de la création manuelle des soldes:`, error);
        throw error;
    }
};

const installmentController = {
    // Créer les versements par défaut pour une classe (utilise les modalités du niveau)
    createDefaultInstallments: async(req, res) => {
        const { class_id, payment_type } = req.body;

        if (!class_id || !payment_type) {
            return res.status(400).json({
                message: 'class_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier si la classe existe et récupérer son niveau
            const [classExists] = await connection.query(`
                SELECT c.id, c.name, l.id as level_id, l.name as level_name, l.amount, l.amount_non_assigned
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE c.id = ?
            `, [class_id]);

            if (classExists.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Classe non trouvée' });
            }

            const classInfo = classExists[0];

            // Vérifier si le niveau a des modalités définies
            const [levelInstallments] = await connection.query(`
                SELECT * FROM level_installments 
                WHERE level_id = ? AND payment_type = ?
                ORDER BY installment_number
            `, [classInfo.level_id, payment_type]);

            if (levelInstallments.length === 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Aucune modalité de paiement définie pour le niveau ${classInfo.level_name} et le type ${payment_type}. Veuillez d'abord configurer les modalités au niveau du niveau.`
                });
            }

            // Vérifier si des versements existent déjà pour cette classe et type
            const [existingInstallments] = await connection.query(
                'SELECT id FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? AND li.payment_type = ?', [class_id, payment_type]
            );

            if (existingInstallments.length > 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: 'Des versements existent déjà pour cette classe et ce type de paiement'
                });
            }

            // Créer les versements en utilisant les modalités du niveau
            for (const levelInstallment of levelInstallments) {
                await connection.query(
                    `INSERT INTO level_installments 
                    (level_id, payment_type, installment_number, amount, due_date, percentage) 
                    VALUES (?, ?, ?, ?, ?, ?)`, [
                        classInfo.level_id,
                        payment_type,
                        levelInstallment.installment_number,
                        levelInstallment.amount,
                        levelInstallment.due_date,
                        levelInstallment.percentage
                    ]
                );
            }

            await connection.commit();

            res.status(201).json({
                message: 'Versements créés avec succès',
                class_name: classInfo.name,
                payment_type: payment_type,
                total_amount: classAmount,
                installments_created: installments.length,
                installments: installments
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la création des versements:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Obtenir les versements d'une classe
    getClassInstallments: async(req, res) => {
        const { class_id } = req.params;
        const { payment_type, school_year } = req.query;

        try {
            let query = `
                SELECT li.*, c.name as class_name
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ?
            `;
            const params = [class_id];

            if (payment_type) {
                query += ' AND i.payment_type = ?';
                params.push(payment_type);
            }

            query += ' ORDER BY i.installment_number';

            const [installments] = await pool.query(query, params);

            // Si aucun versement trouvé, proposer de créer les versements par défaut
            if (installments.length === 0) {
                const [classInfo] = await pool.query(
                    'SELECT c.name, l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
                );

                if (classInfo.length > 0) {
                    return res.json({
                        installments: [],
                        class_info: classInfo[0],
                        message: 'Aucun versement trouvé. Vous pouvez créer les versements par défaut.',
                        can_create_default: true
                    });
                }
            }

            res.json({
                installments: installments,
                total_installments: installments.length
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des versements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les versements d'un étudiant
    getStudentInstallments: async(req, res) => {
        const { student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer la classe de l'étudiant
            const [enrollment] = await pool.query(
                `SELECT e.class_id, c.name as class_name, sa.is_assigned
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
                WHERE e.student_id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (enrollment.length === 0) {
                return res.status(404).json({
                    message: 'Étudiant non inscrit dans une classe pour cette année scolaire'
                });
            }

            const classId = enrollment[0].class_id;
            const isAssigned = enrollment[0].is_assigned || 0;
            const paymentType = isAssigned ? 'assigned' : 'non_assigned';

            // Récupérer les versements avec les soldes depuis level_installments
            const [installments] = await pool.query(
                `SELECT 
                    li.*,
                    sib.total_amount,
                    sib.amount_paid,
                    sib.balance,
                    sib.is_overdue,
                    sib.last_payment_date,
                    CASE 
                        WHEN sib.balance = 0 THEN 'paid'
                        WHEN sib.is_overdue = 1 THEN 'overdue'
                        WHEN li.due_date < CURDATE() THEN 'overdue'
                        ELSE 'pending'
                    END as status
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                LEFT JOIN student_installment_balances sib ON li.id = sib.level_installment_id 
                    AND sib.student_id = ? AND sib.school_year = ?
                WHERE c.id = ? AND li.payment_type = ?
                ORDER BY li.installment_number`, [student_id, selectedSchoolYear, classId, paymentType]
            );

            // Si aucun solde trouvé, créer les soldes
            if (installments.length > 0 && !installments[0].total_amount) {
                try {
                    // Utiliser directement la fonction JavaScript robuste
                    await createStudentInstallmentBalancesManually(student_id, classId, selectedSchoolYear);
                } catch (error) {
                    console.log(`[DEBUG] Erreur lors de la création des soldes pour l'étudiant ${student_id}:`, error.message);
                    // La fonction JavaScript a échoué, on ne peut pas faire plus
                }

                // Récupérer à nouveau avec les soldes créés
                const [updatedInstallments] = await pool.query(
                    `SELECT 
                        li.*,
                        sib.total_amount,
                        sib.amount_paid,
                        sib.balance,
                        sib.is_overdue,
                        sib.last_payment_date,
                        CASE 
                            WHEN sib.balance = 0 THEN 'paid'
                            WHEN sib.is_overdue = 1 THEN 'overdue'
                            WHEN li.due_date < CURDATE() THEN 'overdue'
                            ELSE 'pending'
                        END as status
                    FROM level_installments li
                    JOIN classes c ON li.level_id = c.level_id
                    LEFT JOIN student_installment_balances sib ON li.id = sib.level_installment_id 
                        AND sib.student_id = ? AND sib.school_year = ?
                    WHERE c.id = ? AND li.payment_type = ?
                    ORDER BY li.installment_number`, [student_id, selectedSchoolYear, classId, paymentType]
                );

                return res.json({
                    installments: updatedInstallments,
                    class_name: enrollment[0].class_name,
                    payment_type: paymentType,
                    school_year: selectedSchoolYear
                });
            }

            res.json({
                installments: installments,
                class_name: enrollment[0].class_name,
                payment_type: paymentType,
                school_year: selectedSchoolYear
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des versements de l\'étudiant:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Effectuer un paiement de versement avec report automatique
    makeInstallmentPayment: async(req, res) => {
        const { installment_id, student_id, amount_paid, payment_method, description } = req.body;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        if (!installment_id || !student_id || !amount_paid || !payment_method) {
            return res.status(400).json({
                message: 'installment_id, student_id, amount_paid et payment_method sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier que le versement existe
            const [installment] = await connection.query(
                'SELECT * FROM level_installments WHERE id = ?', [installment_id]
            );

            if (installment.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            // Vérifier que l'étudiant existe et est inscrit
            const [student] = await connection.query(
                `SELECT s.*, e.class_id, e.school_year
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                WHERE s.id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (student.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Étudiant non trouvé ou non inscrit' });
            }

            // Récupérer tous les versements du niveau pour ce type de paiement
            const [allInstallments] = await connection.query(
                `SELECT li.* FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ? AND li.payment_type = ? 
                ORDER BY li.installment_number`, [student[0].class_id, installment[0].payment_type]
            );

            // Trouver l'index du versement actuel
            const currentIndex = allInstallments.findIndex(i => i.id === parseInt(installment_id));
            if (currentIndex === -1) {
                await connection.rollback();
                return res.status(404).json({ message: 'Versement non trouvé dans la classe' });
            }

            // Calculer le montant dû pour ce versement (incluant les montants reportés)
            let amountDueForThisInstallment = installment[0].amount;
            let carriedOverAmount = 0;

            // Ajouter les montants reportés des versements précédents
            for (let i = 0; i < currentIndex; i++) {
                const prevInstallment = allInstallments[i];

                // Récupérer le total payé pour le versement précédent
                const [prevPayments] = await connection.query(
                    `SELECT SUM(ip.amount_paid) as total_paid
                    FROM installment_payments ip
                    WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [prevInstallment.id, student_id, selectedSchoolYear]
                );

                const totalPaidForPrev = prevPayments[0] ? prevPayments[0].total_paid : 0;
                const remainingForPrev = Math.max(0, prevInstallment.amount - totalPaidForPrev);

                // Si le versement précédent est en retard, reporter le montant
                if (new Date(prevInstallment.due_date) < new Date() && remainingForPrev > 0) {
                    carriedOverAmount += remainingForPrev;
                }
            }

            amountDueForThisInstallment += carriedOverAmount;

            // Vérifier le solde actuel du versement
            const [currentPayments] = await connection.query(
                `SELECT SUM(ip.amount_paid) as total_paid
                FROM installment_payments ip
                WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            const currentTotalPaid = currentPayments[0] ? currentPayments[0].total_paid : 0;
            const currentRemaining = Math.max(0, amountDueForThisInstallment - currentTotalPaid);

            if (currentRemaining <= 0) {
                await connection.rollback();
                return res.status(400).json({ message: 'Ce versement est déjà entièrement payé' });
            }

            // Créer le paiement principal
            const [paymentResult] = await connection.query(
                `INSERT INTO payments 
                (student_id, amount, payment_date, status, payment_method, school_year, class_id, created_by, description)
                VALUES (?, ?, NOW(), 'completed', ?, ?, ?, ?, ?)`, [student_id, amount_paid, payment_method, selectedSchoolYear, student[0].class_id, req.user.id, description]
            );

            // Créer l'enregistrement de paiement de versement
            await connection.query(
                `INSERT INTO installment_payments 
                (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [installment_id, student_id, amount_paid, payment_method, description, req.user.id, selectedSchoolYear]
            );

            // Gérer le report automatique du surplus
            let surplusAmount = 0;
            let nextInstallment = null;
            if (amount_paid > currentRemaining) {
                surplusAmount = amount_paid - currentRemaining;

                console.log(`[DEBUG SURPLUS] Surplus détecté: ${surplusAmount} F CFA`);

                // Trouver le prochain versement non payé
                for (let i = currentIndex + 1; i < allInstallments.length; i++) {
                    const potentialNext = allInstallments[i];

                    // Vérifier le solde du versement potentiel
                    const [nextPayments] = await connection.query(
                        `SELECT SUM(ip.amount_paid) as total_paid
                        FROM installment_payments ip
                        WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [potentialNext.id, student_id, selectedSchoolYear]
                    );

                    const nextTotalPaid = nextPayments[0] ? nextPayments[0].total_paid : 0;
                    const nextRemaining = Math.max(0, potentialNext.amount - nextTotalPaid);

                    if (nextRemaining > 0) {
                        nextInstallment = potentialNext;
                        break;
                    }
                }

                if (nextInstallment) {
                    console.log(`[DEBUG SURPLUS] Report du surplus ${surplusAmount} vers le versement ${nextInstallment.installment_number}`);

                    // Créer un paiement pour le versement suivant avec le surplus
                    await connection.query(
                        `INSERT INTO installment_payments 
                         (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                         VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [
                            nextInstallment.id,
                            student_id,
                            surplusAmount,
                            payment_method,
                            `Report automatique du surplus du versement ${installment[0].installment_number}`,
                            req.user.id,
                            selectedSchoolYear
                        ]
                    );

                    console.log(`[DEBUG SURPLUS] Surplus de ${surplusAmount} F CFA reporté avec succès vers le versement ${nextInstallment.installment_number}`);
                } else {
                    console.log('[DEBUG SURPLUS] Aucun versement suivant trouvé pour le report du surplus');
                }
            } else {
                console.log('[DEBUG SURPLUS] Aucun surplus détecté');
            }

            // Mettre à jour les soldes
            await connection.query(
                'CALL UpdateInstallmentBalance(?, ?, ?, ?)', [installment_id, student_id, amount_paid, selectedSchoolYear]
            );

            // Si il y a un surplus, mettre à jour le solde du versement suivant
            if (surplusAmount > 0 && nextInstallment) {
                await connection.query(
                    'CALL UpdateInstallmentBalance(?, ?, ?, ?)', [nextInstallment.id, student_id, surplusAmount, selectedSchoolYear]
                );
            }

            // Marquer les versements en retard
            await connection.query(
                'CALL MarkOverdueInstallments(?)', [selectedSchoolYear]
            );

            // Mettre à jour les soldes basés sur les paiements réels pour cet étudiant
            try {
                await updateStudentInstallmentBalancesFromPayments(student_id, student[0].class_id, selectedSchoolYear);
            } catch (error) {
                console.log(`[DEBUG] Erreur lors de la mise à jour des soldes après paiement pour l'étudiant ${student_id}:`, error.message);
                // Ne pas faire échouer la transaction si la mise à jour des soldes échoue
            }

            await connection.commit();

            // Récupérer les informations mises à jour
            const [updatedBalance] = await connection.query(
                `SELECT sib.*, li.installment_number, li.due_date
                FROM student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE sib.level_installment_id = ? AND sib.student_id = ? AND sib.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            res.status(201).json({
                message: 'Paiement de versement enregistré avec succès',
                payment_id: paymentResult.insertId,
                installment_number: installment[0].installment_number,
                amount_paid: amount_paid,
                amount_due_for_installment: amountDueForThisInstallment,
                carried_over_amount: carriedOverAmount,
                surplus_amount: surplusAmount,
                remaining_balance: updatedBalance[0] ? updatedBalance[0].balance : 0,
                payment_method: payment_method
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors du paiement de versement:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Obtenir l'historique des paiements d'un versement
    getInstallmentPaymentHistory: async(req, res) => {
        const { installment_id, student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            const [payments] = await pool.query(
                `SELECT 
                    ip.*,
                    ip.payment_date,
                    ip.payment_method,
                    ip.description,
                    li.installment_number,
                    CONCAT(u.first_name, ' ', u.last_name) as created_by_name
                FROM installment_payments ip
                JOIN level_installments li ON ip.level_installment_id = li.id
                LEFT JOIN users u ON ip.created_by = u.id
                WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?
                ORDER BY ip.payment_date DESC`, [installment_id, student_id, selectedSchoolYear]
            );

            res.json({
                payments: payments,
                total_payments: payments.length,
                total_amount_paid: payments.reduce((sum, p) => sum + Number(p.amount_paid), 0)
            });

        } catch (error) {
            console.error('Erreur lors de la récupération de l\'historique des paiements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir le résumé des versements d'un étudiant
    getStudentInstallmentSummary: async(req, res) => {
        const { student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer le résumé des versements
            const [summary] = await pool.query(
                `SELECT 
                    li.*,
                    sib.total_amount,
                    sib.amount_paid,
                    sib.balance,
                    sib.is_overdue,
                    c.name as class_name,
                    li.payment_type
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                JOIN student_installment_balances sib ON li.id = sib.level_installment_id
                WHERE sib.student_id = ? AND sib.school_year = ?
                ORDER BY li.installment_number`, [student_id, selectedSchoolYear]
            );

            if (summary.length === 0) {
                return res.json({
                    summary: [],
                    totals: {
                        total_amount: 0,
                        total_paid: 0,
                        total_balance: 0,
                        overdue_amount: 0
                    }
                });
            }

            const totals = {
                total_amount: summary.reduce((sum, s) => sum + Number(s.total_amount), 0),
                total_paid: summary.reduce((sum, s) => sum + Number(s.amount_paid), 0),
                total_balance: summary.reduce((sum, s) => sum + Number(s.balance), 0),
                overdue_amount: summary
                    .filter(s => s.is_overdue)
                    .reduce((sum, s) => sum + Number(s.balance), 0)
            };

            res.json({
                summary: summary,
                totals: totals,
                class_name: summary[0] ? summary[0].class_name : null,
                payment_type: summary[0] ? summary[0].payment_type : null
            });

        } catch (error) {
            console.error('Erreur lors de la récupération du résumé des versements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Envoyer des rappels de paiement par email
    sendPaymentReminders: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer les versements en retard
            const [overdueInstallments] = await pool.query(
                `SELECT 
                    sib.*,
                    li.installment_number,
                    li.due_date,
                    li.amount as installment_amount,
                    c.name as class_name,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name
                FROM student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                JOIN classes c ON li.level_id = c.level_id
                JOIN students s ON sib.student_id = s.id
                WHERE sib.school_year = ? 
                AND sib.balance > 0 
                AND li.due_date < CURDATE()
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''`, [selectedSchoolYear]
            );

            let emailsSent = 0;
            let emailsFailed = 0;

            for (const installment of overdueInstallments) {
                try {
                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: installment.parent_email,
                        subject: `Rappel de paiement - Versement ${installment.installment_number}`,
                        html: `
                            <h2>Rappel de paiement</h2>
                            <p>Bonjour ${installment.parent_first_name || 'Parent'},</p>
                            <p>Nous vous rappelons que le versement ${installment.installment_number} 
                            pour votre enfant <strong>${installment.first_name} ${installment.last_name}</strong> 
                            (classe ${installment.class_name}) est en retard.</p>
                            <p><strong>Détails du versement :</strong></p>
                            <ul>
                                <li><strong>Montant total du versement :</strong> ${Number(installment.installment_amount).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Montant déjà payé :</strong> ${Number(installment.amount_paid).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Montant restant à payer :</strong> ${Number(installment.balance).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Date d'échéance :</strong> ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                <li><strong>Jours de retard :</strong> ${Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24))}</li>
                            </ul>
                            <p>Merci de régulariser cette situation dans les plus brefs délais pour éviter 
                                des complications administratives.</p>
                            <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                <p style="color: #6c757d; font-size: 14px;">
                                    Cordialement,<br>
                                    <strong>L'équipe administrative</strong><br>
                                    ${process.env.SCHOOL_NAME || 'École'}
                                </p>
                            </div>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;

                    console.log(`[RELANCE] Email envoyé à ${installment.parent_email} pour ${installment.first_name} ${installment.last_name}`);

                } catch (emailError) {
                    console.error(`[RELANCE] Erreur lors de l'envoi de l'email à ${installment.parent_email}:`, emailError);
                    emailsFailed++;
                    failedEmails.push({
                        email: installment.parent_email,
                        student: `${installment.first_name} ${installment.last_name}`,
                        error: emailError.message
                    });
                }
            }

            res.json({
                message: 'Relances envoyées avec succès',
                total_overdue: overdueInstallments.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed,
                failed_emails: failedEmails
            });

        } catch (error) {
            console.error('Erreur lors de l\'envoi des relances:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Envoyer des relances pour un niveau entier
    sendLevelReminders: async(req, res) => {
        const { level } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer tous les étudiants du niveau qui ont des versements en retard
            const [unpaidStudents] = await pool.query(
                `SELECT DISTINCT
                    s.id as student_id,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone,
                    c.name as class_name,
                    l.display_name as level_name,
                    COUNT(DISTINCT sib.level_installment_id) as overdue_installments_count,
                    SUM(sib.balance) as total_balance
                FROM students s
                JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                JOIN classes c ON e.class_id = c.id
                JOIN levels l ON c.level_id = l.id
                JOIN student_installment_balances sib ON s.id = sib.student_id
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE l.name = ?
                AND sib.school_year = ?
                AND sib.balance > 0
                AND li.due_date < CURDATE()
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''
                GROUP BY s.id, s.first_name, s.last_name, s.parent_email, s.parent_first_name, s.parent_last_name, s.parent_phone, c.name, l.display_name`, [level, selectedSchoolYear]
            );

            if (unpaidStudents.length === 0) {
                return res.json({
                    message: `Aucun étudiant avec versements en retard trouvé pour le niveau ${level}`,
                    level: level,
                    total_unpaid: 0,
                    emails_sent: 0,
                    emails_failed: 0
                });
            }

            let emailsSent = 0;
            let emailsFailed = 0;
            const failedEmails = [];

            for (const student of unpaidStudents) {
                try {
                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: student.parent_email,
                        subject: `Relance de paiement - Niveau ${student.level_name} (${student.overdue_installments_count} versement(s) en retard)`,
                        html: `
                            <h2>Relance de paiement - Niveau ${student.level_name}</h2>
                            <p>Bonjour ${student.parent_first_name || 'Parent'},</p>
                            <p>Nous vous rappelons que votre enfant <strong>${student.first_name} ${student.last_name}</strong> 
                            (classe ${student.class_name}, niveau ${student.level_name}) a des versements en retard.</p>
                            <p><strong>Résumé des retards :</strong></p>
                            <ul>
                                <li><strong>Nombre de versements en retard :</strong> ${student.overdue_installments_count}</li>
                                <li><strong>Montant total restant à payer :</strong> ${Number(student.total_balance).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Niveau :</strong> ${student.level_name}</li>
                                <li><strong>Classe :</strong> ${student.class_name}</li>
                            </ul>
                            <p>Merci de régulariser cette situation dans les plus brefs délais pour éviter 
                                des complications administratives.</p>
                            <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                <p style="color: #6c757d; font-size: 14px;">
                                    Cordialement,<br>
                                    <strong>L'équipe administrative</strong><br>
                                    ${process.env.SCHOOL_NAME || 'École'}
                                </p>
                            </div>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;

                    console.log(`[RELANCE NIVEAU] Email envoyé à ${student.parent_email} pour ${student.first_name} ${student.last_name} (niveau ${level})`);

                } catch (emailError) {
                    console.error(`[RELANCE NIVEAU] Erreur lors de l'envoi de l'email à ${student.parent_email}:`, emailError);
                    emailsFailed++;
                    failedEmails.push({
                        email: student.parent_email,
                        student: `${student.first_name} ${student.last_name}`,
                        error: emailError.message
                    });
                }
            }

            res.json({
                message: `Relances envoyées avec succès pour le niveau ${level}`,
                level: level,
                total_unpaid: unpaidStudents.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed,
                failed_emails: failedEmails
            });

        } catch (error) {
            console.error('Erreur lors de l\'envoi des relances pour le niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Envoyer des relances pour toute l'école
    sendSchoolReminders: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer tous les étudiants de l'école qui ont des versements en retard
            const [unpaidStudents] = await pool.query(
                `SELECT DISTINCT
                    s.id as student_id,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone,
                    c.name as class_name,
                    l.display_name as level_name,
                    COUNT(DISTINCT sib.level_installment_id) as overdue_installments_count,
                    SUM(sib.balance) as total_balance
                FROM students s
                JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                JOIN classes c ON e.class_id = c.id
                JOIN levels l ON c.level_id = l.id
                JOIN student_installment_balances sib ON s.id = sib.student_id
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE sib.school_year = ?
                AND sib.balance > 0
                AND li.due_date < CURDATE()
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''
                GROUP BY s.id, s.first_name, s.last_name, s.parent_email, s.parent_first_name, s.parent_last_name, s.parent_phone, c.name, l.display_name`, [selectedSchoolYear]
            );

            if (unpaidStudents.length === 0) {
                return res.json({
                    message: 'Aucun étudiant avec versements en retard trouvé dans toute l\'école',
                    total_unpaid: 0,
                    emails_sent: 0,
                    emails_failed: 0
                });
            }

            let emailsSent = 0;
            let emailsFailed = 0;
            const failedEmails = [];

            for (const student of unpaidStudents) {
                try {
                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: student.parent_email,
                        subject: `Relance de paiement - ${student.overdue_installments_count} versement(s) en retard`,
                        html: `
                            <h2>Relance de paiement - École</h2>
                            <p>Bonjour ${student.parent_first_name || 'Parent'},</p>
                            <p>Nous vous rappelons que votre enfant <strong>${student.first_name} ${student.last_name}</strong> 
                            (classe ${student.class_name}, niveau ${student.level_name}) a des versements en retard.</p>
                            <p><strong>Résumé des retards :</strong></p>
                            <ul>
                                <li><strong>Nombre de versements en retard :</strong> ${student.overdue_installments_count}</li>
                                <li><strong>Montant total restant à payer :</strong> ${Number(student.total_balance).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Niveau :</strong> ${student.level_name}</li>
                                <li><strong>Classe :</strong> ${student.class_name}</li>
                            </ul>
                            <p>Merci de régulariser cette situation dans les plus brefs délais pour éviter 
                                des complications administratives.</p>
                            <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                <p style="color: #6c757d; font-size: 14px;">
                                    Cordialement,<br>
                                    <strong>L'équipe administrative</strong><br>
                                    ${process.env.SCHOOL_NAME || 'École'}
                                </p>
                            </div>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;

                    console.log(`[RELANCE ÉCOLE] Email envoyé à ${student.parent_email} pour ${student.first_name} ${student.last_name}`);

                } catch (emailError) {
                    console.error(`[RELANCE ÉCOLE] Erreur lors de l'envoi de l'email à ${student.parent_email}:`, emailError);
                    emailsFailed++;
                    failedEmails.push({
                        email: student.parent_email,
                        student: `${student.first_name} ${student.last_name}`,
                        error: emailError.message
                    });
                }
            }

            res.json({
                message: 'Relances envoyées avec succès pour toute l\'école',
                total_unpaid: unpaidStudents.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed,
                failed_emails: failedEmails
            });

        } catch (error) {
            console.error('Erreur lors de l\'envoi des relances pour toute l\'école:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour un versement
    updateInstallment: async(req, res) => {
        const { installment_id } = req.params;
        const { amount, due_date, percentage } = req.body;

        try {
            const [result] = await pool.query(
                `UPDATE level_installments 
                SET amount = ?, due_date = ?, percentage = ?, updated_at = NOW()
                WHERE id = ?`, [amount, due_date, percentage, installment_id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            // Mettre à jour les soldes des étudiants
            await pool.query(
                `UPDATE student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                SET sib.total_amount = li.amount,
                    sib.balance = li.amount - sib.amount_paid
                WHERE li.id = ?`, [installment_id]
            );

            res.json({ message: 'Versement mis à jour avec succès' });

        } catch (error) {
            console.error('Erreur lors de la mise à jour du versement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer un versement
    deleteInstallment: async(req, res) => {
        const { installment_id } = req.params;

        try {
            // Vérifier s'il y a des paiements pour ce versement
            const [payments] = await pool.query(
                'SELECT COUNT(*) as count FROM installment_payments WHERE level_installment_id = ?', [installment_id]
            );

            if (payments[0].count > 0) {
                return res.status(400).json({
                    message: 'Impossible de supprimer ce versement car il y a des paiements associés'
                });
            }

            const [result] = await pool.query(
                'DELETE FROM level_installments WHERE id = ?', [installment_id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            res.json({ message: 'Versement supprimé avec succès' });

        } catch (error) {
            console.error('Erreur lors de la suppression du versement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les modalités de paiement d'une classe avec les paiements des étudiants
    getClassPaymentModalities: async(req, res) => {
        const { class_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer les informations de la classe
            const [classInfo] = await pool.query(`
                SELECT c.*, 
                       l.amount as assigned_amount,
                       l.amount_non_assigned as non_assigned_amount,
                       l.registration_fee_assigned,
                       l.registration_fee_non_assigned
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE c.id = ?
            `, [class_id]);

            if (classInfo.length === 0) {
                return res.status(404).json({
                    message: 'Classe non trouvée'
                });
            }

            const classData = classInfo[0];

            // Récupérer les modalités de paiement du niveau de la classe
            const [installments] = await pool.query(`
                SELECT li.*, c.name as class_name, c.id as class_id
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ?
                ORDER BY li.payment_type, li.installment_number
            `, [class_id]);

            // Récupérer tous les étudiants de la classe
            const [students] = await pool.query(`
                SELECT s.*, sa.is_assigned,
                       CONCAT(s.first_name, ' ', s.last_name) as full_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = e.school_year
                WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
                ORDER BY s.last_name, s.first_name
            `, [class_id, selectedSchoolYear]);

            // Pour chaque étudiant, calculer les paiements par versement
            const studentsWithPayments = await Promise.all(students.map(async(student) => {
                const paymentType = student.is_assigned ? 'assigned' : 'non_assigned';
                const totalTuitionFee = student.is_assigned ? classData.assigned_amount : classData.non_assigned_amount;
                const registrationFee = student.is_assigned ? classData.registration_fee_assigned : classData.registration_fee_non_assigned;

                // Récupérer les paiements initiaux (inscription, finalisation, réinscription)
                // Logique améliorée : prendre le premier paiement de l'année + les paiements avec mots-clés
                const [initialPayments] = await pool.query(`
                    SELECT SUM(amount) as total_initial_fees
                    FROM payments 
                    WHERE student_id = ? AND school_year = ? 
                    AND (status = 'completed' OR status = 'paid' OR status = 'bon')
                    AND (
                        -- Premier paiement de l'année (inscription)
                        id = (
                            SELECT MIN(p2.id) 
                            FROM payments p2 
                            WHERE p2.student_id = payments.student_id 
                            AND p2.school_year = payments.school_year
                            AND (p2.status = 'completed' OR p2.status = 'paid' OR p2.status = 'bon')
                        )
                        OR
                        -- Paiements avec mots-clés spécifiques
                        LOWER(description) LIKE '%inscription%' 
                        OR LOWER(description) LIKE '%finalisation%' 
                        OR LOWER(description) LIKE '%réinscription%' 
                        OR LOWER(description) LIKE '%reinscription%'
                        OR LOWER(description) LIKE '%inscri%'
                        OR LOWER(description) LIKE '%final%'
                        OR LOWER(description) LIKE '%reinscri%'
                        OR LOWER(description) LIKE '%frais d\\'inscription%'
                        OR LOWER(description) LIKE '%frais inscription%'
                    )
                `, [student.id, selectedSchoolYear]);



                const initialFees = initialPayments[0] ? initialPayments[0].total_initial_fees || 0 : 0;

                // Calculer le surplus des paiements initiaux
                const amountDueForInstallments = totalTuitionFee - registrationFee;
                const surplusFromInitial = Math.max(0, initialFees - amountDueForInstallments);

                // Récupérer les versements correspondants au type de paiement de l'étudiant
                const studentInstallments = installments.filter(i => i.payment_type === paymentType);

                // Récupérer les paiements de versements depuis la table installment_payments
                const [installmentPayments] = await pool.query(`
                    SELECT ip.*, li.id as level_installment_id
                    FROM installment_payments ip
                    JOIN level_installments li ON ip.level_installment_id = li.id
                    WHERE ip.student_id = ? AND ip.school_year = ?
                    ORDER BY li.installment_number
                `, [student.id, selectedSchoolYear]);

                // Calculer les paiements pour chaque versement
                const installmentsWithPayments = await Promise.all(studentInstallments.map(async(installment, index) => {
                    // Récupérer tous les paiements pour ce versement
                    const [payments] = await pool.query(`
                        SELECT ip.*, ip.payment_date, ip.payment_method
                        FROM installment_payments ip
                        WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?
                        ORDER BY ip.payment_date
                    `, [installment.id, student.id, selectedSchoolYear]);

                    // Calculer le total payé pour ce versement
                    const totalPaid = payments.reduce((sum, payment) => sum + Number(payment.amount_paid), 0);

                    // Calculer le surplus appliqué à ce versement
                    let surplusApplied = 0;
                    if (surplusFromInitial > 0 && index === 0) {
                        // Appliquer le surplus au premier versement
                        surplusApplied = Math.min(surplusFromInitial, installment.amount);
                    }

                    const totalPaidWithSurplus = totalPaid + surplusApplied;
                    const remainingAmount = Math.max(0, installment.amount - totalPaidWithSurplus);
                    const isOverdue = new Date(installment.due_date) < new Date() && remainingAmount > 0;

                    return {
                        ...installment,
                        payments: payments,
                        total_paid: totalPaid,
                        surplus_applied: surplusApplied,
                        remaining_amount: remainingAmount,
                        is_overdue: isOverdue,
                        is_paid: totalPaidWithSurplus >= installment.amount
                    };
                }));

                return {
                    ...student,
                    payment_type: paymentType,
                    installments: installmentsWithPayments,
                    total_tuition_fee: totalTuitionFee,
                    registration_fee: registrationFee,
                    initial_fees: initialFees,
                    surplus_from_initial: surplusFromInitial,
                    total_amount_due: amountDueForInstallments,
                    total_amount_paid: installmentsWithPayments.reduce((sum, i) => sum + i.total_paid, 0),
                    total_remaining: Math.max(0, amountDueForInstallments - (installmentsWithPayments.reduce((sum, i) => sum + i.total_paid, 0) + surplusFromInitial))
                };
            }));

            res.json({
                class_id: class_id,
                class_name: classData.name,
                school_year: selectedSchoolYear,
                assigned_amount: classData.assigned_amount,
                non_assigned_amount: classData.non_assigned_amount,
                installments: installments,
                students: studentsWithPayments
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des modalités de paiement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Effectuer un paiement de versement avec report automatique
    makeInstallmentPaymentWithCarryOver: async(req, res) => {
        const { installment_id, student_id, amount_paid, payment_method, description } = req.body;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        if (!installment_id || !student_id || !amount_paid || !payment_method) {
            return res.status(400).json({
                message: 'installment_id, student_id, amount_paid et payment_method sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier que le versement existe
            const [installment] = await connection.query(
                'SELECT * FROM level_installments WHERE id = ?', [installment_id]
            );

            if (installment.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            // Vérifier que l'étudiant existe et est inscrit
            const [student] = await connection.query(
                `SELECT s.*, e.class_id, e.school_year
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                WHERE s.id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (student.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Étudiant non trouvé ou non inscrit' });
            }

            // Récupérer tous les versements du niveau pour ce type de paiement
            const [allInstallments] = await connection.query(
                `SELECT li.* FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ? AND li.payment_type = ? 
                ORDER BY li.installment_number`, [student[0].class_id, installment[0].payment_type]
            );

            // Trouver l'index du versement actuel
            const currentIndex = allInstallments.findIndex(i => i.id === parseInt(installment_id));
            if (currentIndex === -1) {
                await connection.rollback();
                return res.status(404).json({ message: 'Versement non trouvé dans la classe' });
            }

            // Calculer le montant dû pour ce versement (incluant les montants reportés)
            let amountDueForThisInstallment = installment[0].amount;
            let carriedOverAmount = 0;

            // Ajouter les montants reportés des versements précédents
            for (let i = 0; i < currentIndex; i++) {
                const prevInstallment = allInstallments[i];

                // Récupérer le total payé pour le versement précédent
                const [prevPayments] = await connection.query(
                    `SELECT SUM(ip.amount_paid) as total_paid
                    FROM installment_payments ip
                    WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [prevInstallment.id, student_id, selectedSchoolYear]
                );

                const totalPaidForPrev = prevPayments[0] ? prevPayments[0].total_paid : 0;
                const remainingForPrev = Math.max(0, prevInstallment.amount - totalPaidForPrev);

                // Si le versement précédent est en retard, reporter le montant
                if (new Date(prevInstallment.due_date) < new Date() && remainingForPrev > 0) {
                    carriedOverAmount += remainingForPrev;
                }
            }

            amountDueForThisInstallment += carriedOverAmount;

            // Vérifier le solde actuel du versement
            const [currentPayments] = await connection.query(
                `SELECT SUM(ip.amount_paid) as total_paid
                FROM installment_payments ip
                WHERE ip.level_installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            const currentTotalPaid = currentPayments[0] ? currentPayments[0].total_paid : 0;
            const currentRemaining = Math.max(0, amountDueForThisInstallment - currentTotalPaid);

            if (currentRemaining <= 0) {
                await connection.rollback();
                return res.status(400).json({ message: 'Ce versement est déjà entièrement payé' });
            }

            // Créer le paiement principal
            const [paymentResult] = await connection.query(
                `INSERT INTO payments 
                (student_id, amount, payment_date, status, payment_method, school_year, class_id, created_by, description)
                VALUES (?, ?, NOW(), 'completed', ?, ?, ?, ?, ?)`, [student_id, amount_paid, payment_method, selectedSchoolYear, student[0].class_id, req.user.id, description]
            );

            // Créer l'enregistrement de paiement de versement
            await connection.query(
                `INSERT INTO installment_payments 
                (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [installment_id, student_id, amount_paid, payment_method, description, req.user.id, selectedSchoolYear]
            );

            // Mettre à jour les soldes
            await connection.query(
                'CALL UpdateInstallmentBalance(?, ?, ?, ?)', [installment_id, student_id, amount_paid, selectedSchoolYear]
            );

            // Marquer les versements en retard
            await connection.query(
                'CALL MarkOverdueInstallments(?)', [selectedSchoolYear]
            );

            await connection.commit();

            // Récupérer les informations mises à jour
            const [updatedBalance] = await connection.query(
                `SELECT sib.*, li.installment_number, li.due_date
                FROM student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE sib.level_installment_id = ? AND sib.student_id = ? AND sib.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            res.status(201).json({
                message: 'Paiement de versement enregistré avec succès',
                payment_id: paymentResult.insertId,
                installment_number: installment[0].installment_number,
                amount_paid: amount_paid,
                amount_due_for_installment: amountDueForThisInstallment,
                carried_over_amount: carriedOverAmount,
                remaining_balance: updatedBalance[0] ? updatedBalance[0].balance : 0,
                payment_method: payment_method
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors du paiement de versement:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Corriger les paiements existants avec report automatique du surplus
    fixExistingPaymentsWithSurplus: async(req, res) => {
        const { student_id, school_year } = req.params;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer les informations de l'étudiant
            const [studentInfo] = await connection.query(
                `SELECT s.*, e.class_id, sa.is_assigned
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = e.school_year
                WHERE s.id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (studentInfo.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Étudiant non trouvé' });
            }

            // Récupérer tous les paiements principaux pour cet étudiant
            const [mainPayments] = await connection.query(
                `SELECT * FROM payments 
                WHERE student_id = ? AND school_year = ?
                ORDER BY payment_date`, [student_id, selectedSchoolYear]
            );

            // Récupérer tous les paiements de versements pour cet étudiant
            const [installmentPayments] = await connection.query(
                `SELECT ip.*, li.installment_number, li.amount as installment_amount, c.id as class_id, li.payment_type
                FROM installment_payments ip
                JOIN level_installments li ON ip.level_installment_id = li.id
                JOIN classes c ON li.level_id = c.level_id
                WHERE ip.student_id = ? AND ip.school_year = ?
                ORDER BY li.installment_number, ip.payment_date`, [student_id, selectedSchoolYear]
            );

            // Récupérer les soldes actuels
            const [currentBalances] = await connection.query(
                `SELECT sib.*, li.installment_number, li.amount as installment_amount, li.payment_type
                FROM student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE sib.student_id = ? AND sib.school_year = ?
                ORDER BY li.installment_number`, [student_id, selectedSchoolYear]
            );

            let correctionsMade = 0;
            let debugInfo = {
                student_id: student_id,
                school_year: selectedSchoolYear,
                student_info: studentInfo[0],
                main_payments: mainPayments,
                installment_payments: installmentPayments,
                current_balances: currentBalances
            };

            // Calculer le total des paiements principaux
            const totalMainPayments = mainPayments.reduce((sum, p) => sum + Number(p.amount), 0);
            const totalInstallmentPayments = installmentPayments.reduce((sum, p) => sum + Number(p.amount_paid), 0);

            debugInfo.totals = {
                main_payments_total: totalMainPayments,
                installment_payments_total: totalInstallmentPayments,
                difference: totalMainPayments - totalInstallmentPayments
            };

            // Si il y a une différence, cela signifie qu'il y a un surplus non reporté
            if (totalMainPayments > totalInstallmentPayments) {
                const surplusAmount = totalMainPayments - totalInstallmentPayments;

                // Trouver le premier versement qui n'est pas entièrement payé
                const unpaidInstallments = currentBalances.filter(balance => balance.balance > 0);

                if (unpaidInstallments.length > 0) {
                    const nextInstallment = unpaidInstallments[0];

                    // Vérifier si le surplus a déjà été reporté
                    const [existingSurplusPayment] = await connection.query(
                        `SELECT * FROM installment_payments 
                        WHERE level_installment_id = ? AND student_id = ? AND school_year = ?
                        AND description LIKE '%Report automatique du surplus%'`, [
                            nextInstallment.level_installment_id, student_id, selectedSchoolYear
                        ]
                    );

                    if (existingSurplusPayment.length === 0) {
                        // Créer le paiement de report du surplus
                        await connection.query(
                            `INSERT INTO installment_payments 
                            (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                            VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [
                                nextInstallment.level_installment_id,
                                student_id,
                                surplusAmount,
                                mainPayments[0].payment_method,
                                `Report automatique du surplus - Correction automatique`,
                                mainPayments[0].created_by || 1,
                                selectedSchoolYear
                            ]
                        );

                        correctionsMade++;
                        debugInfo.surplus_correction = {
                            amount: surplusAmount,
                            applied_to_installment: nextInstallment.installment_number
                        };
                    }
                }
            }

            // Mettre à jour tous les soldes
            if (correctionsMade > 0) {
                // Recalculer tous les soldes pour cet étudiant
                await connection.query(
                    `UPDATE student_installment_balances sib
                    JOIN level_installments li ON sib.level_installment_id = li.id
                    SET sib.amount_paid = (
                        SELECT COALESCE(SUM(ip.amount_paid), 0)
                        FROM installment_payments ip
                        WHERE ip.level_installment_id = sib.level_installment_id 
                        AND ip.student_id = sib.student_id 
                        AND ip.school_year = sib.school_year
                    ),
                    sib.balance = sib.total_amount - (
                        SELECT COALESCE(SUM(ip.amount_paid), 0)
                        FROM installment_payments ip
                        WHERE ip.level_installment_id = sib.level_installment_id 
                        AND ip.student_id = sib.student_id 
                        AND ip.school_year = sib.school_year
                    )
                    WHERE sib.student_id = ? AND sib.school_year = ?`, [student_id, selectedSchoolYear]
                );

                // Marquer les versements en retard
                await connection.query(
                    'CALL MarkOverdueInstallments(?)', [selectedSchoolYear]
                );
            }

            await connection.commit();

            res.json({
                message: 'Corrections appliquées avec succès',
                corrections_made: correctionsMade,
                student_id: student_id,
                school_year: selectedSchoolYear,
                debug_info: debugInfo
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la correction des paiements:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Recalculer les pourcentages des versements d'une classe
    recalculateInstallmentPercentages: async(req, res) => {
        const { class_id, payment_type } = req.params;

        if (!class_id || !payment_type) {
            return res.status(400).json({
                message: 'class_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer les informations de la classe
            const [classInfo] = await connection.query(
                'SELECT c.id, c.name, l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
            );

            if (classInfo.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Classe non trouvée' });
            }

            const classAmount = payment_type === 'assigned' ? classInfo[0].amount : classInfo[0].amount_non_assigned;

            if (!classAmount || classAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            // Récupérer les versements existants
            const [installments] = await connection.query(
                'SELECT * FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? AND li.payment_type = ? ORDER BY li.installment_number', [class_id, payment_type]
            );

            if (installments.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Aucun versement trouvé pour cette classe et ce type' });
            }

            // Recalculer les pourcentages
            for (const installment of installments) {
                const newPercentage = ((installment.amount / classAmount) * 100).toFixed(2);

                await connection.query(
                    'UPDATE level_installments SET percentage = ? WHERE id = ?', [newPercentage, installment.id]
                );
            }

            await connection.commit();

            res.json({
                message: 'Pourcentages recalculés avec succès',
                class_name: classInfo[0].name,
                payment_type: payment_type,
                total_amount: classAmount,
                installments_updated: installments.length
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors du recalcul des pourcentages:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Corriger automatiquement tous les paiements avec surplus non reporté
    fixAllSurplusPayments: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer tous les étudiants avec des paiements potentiellement en surplus
            const [studentsWithPayments] = await pool.query(
                `SELECT DISTINCT p.student_id, s.first_name, s.last_name
                FROM payments p
                JOIN students s ON p.student_id = s.id
                WHERE p.school_year = ? AND p.status = 'completed'
                ORDER BY s.last_name, s.first_name`, [selectedSchoolYear]
            );

            let totalCorrections = 0;
            const correctionsDetails = [];

            for (const student of studentsWithPayments) {
                try {
                    // Utiliser la fonction existante pour corriger chaque étudiant
                    const [correctionResult] = await pool.query(
                        'CALL FixStudentSurplusPayments(?, ?)', [student.student_id, selectedSchoolYear]
                    );

                    if (correctionResult && correctionResult.length > 0) {
                        totalCorrections += correctionResult[0].corrections_made || 0;
                        correctionsDetails.push({
                            student_id: student.student_id,
                            student_name: `${student.first_name} ${student.last_name}`,
                            corrections: correctionResult[0].corrections_made || 0
                        });
                    }
                } catch (error) {
                    console.error(`Erreur lors de la correction pour l'étudiant ${student.student_id}:`, error);
                }
            }

            res.json({
                message: 'Correction automatique terminée',
                total_students_processed: studentsWithPayments.length,
                total_corrections_made: totalCorrections,
                corrections_details: correctionsDetails
            });

        } catch (error) {
            console.error('Erreur lors de la correction automatique:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Corriger l'affichage des paiements pour tous les étudiants
    fixPaymentDisplay: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // 1. Supprimer tous les soldes existants pour recréer à partir de zéro
            await connection.query(
                'DELETE FROM student_installment_balances WHERE school_year = ?', [selectedSchoolYear]
            );

            // 2. Recréer tous les soldes pour tous les étudiants
            await connection.query(`
                INSERT INTO student_installment_balances (
                    student_id, 
                    level_installment_id, 
                    school_year, 
                    total_amount, 
                    amount_paid, 
                    balance, 
                    is_overdue, 
                    last_payment_date
                )
                SELECT 
                    e.student_id,
                    li.id as level_installment_id,
                    e.school_year,
                    li.amount as total_amount,
                    0 as amount_paid,
                    li.amount as balance,
                    0 as is_overdue,
                    NULL as last_payment_date
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                JOIN level_installments li ON li.level_id = c.level_id
                WHERE e.status = 'active' AND e.school_year = ?
            `, [selectedSchoolYear]);

            // 3. Mettre à jour les soldes avec les paiements existants
            await connection.query(`
                UPDATE student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                SET sib.amount_paid = (
                    SELECT COALESCE(SUM(ip.amount_paid), 0)
                    FROM installment_payments ip
                    WHERE ip.level_installment_id = sib.level_installment_id 
                    AND ip.student_id = sib.student_id 
                    AND ip.school_year = sib.school_year
                ),
                sib.balance = sib.total_amount - (
                    SELECT COALESCE(SUM(ip.amount_paid), 0)
                    FROM installment_payments ip
                    WHERE ip.level_installment_id = sib.level_installment_id 
                    AND ip.student_id = sib.student_id 
                    AND ip.school_year = sib.school_year
                )
                WHERE sib.school_year = ?
            `, [selectedSchoolYear]);

            // 4. Marquer les versements en retard
            await connection.query(`
                UPDATE student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                SET sib.is_overdue = 1
                WHERE li.due_date < CURDATE() AND sib.balance > 0 AND sib.school_year = ?
            `, [selectedSchoolYear]);

            // 5. Marquer comme non en retard les versements payés
            await connection.query(`
                UPDATE student_installment_balances sib
                SET sib.is_overdue = 0
                WHERE sib.balance = 0 AND sib.school_year = ?
            `, [selectedSchoolYear]);

            await connection.commit();

            // 6. Vérifier les résultats
            const [results] = await connection.query(`
                SELECT 
                    'Total soldes créés' as description,
                    COUNT(*) as count
                FROM student_installment_balances
                WHERE school_year = ?
                UNION ALL
                SELECT 
                    'Soldes avec paiements' as description,
                    COUNT(*) as count
                FROM student_installment_balances
                WHERE amount_paid > 0 AND school_year = ?
                UNION ALL
                SELECT 
                    'Versements en retard' as description,
                    COUNT(*) as count
                FROM student_installment_balances
                WHERE is_overdue = 1 AND school_year = ?
            `, [selectedSchoolYear, selectedSchoolYear, selectedSchoolYear]);

            res.json({
                message: 'Affichage des paiements corrigé avec succès',
                school_year: selectedSchoolYear,
                results: results
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la correction de l\'affichage des paiements:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Envoyer des relances pour un versement spécifique d'une classe
    sendInstallmentReminders: async(req, res) => {
        const { class_id, installment_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer les informations du versement
            const [installmentInfo] = await pool.query(
                `SELECT li.*, c.name as class_name
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE li.id = ? AND c.id = ?`, [installment_id, class_id]
            );

            if (installmentInfo.length === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            const installment = installmentInfo[0];

            // Vérifier si la date d'échéance est passée
            if (new Date(installment.due_date) >= new Date()) {
                return res.status(400).json({
                    message: 'La date d\'échéance de ce versement n\'est pas encore passée'
                });
            }

            // Récupérer tous les étudiants qui ont un solde impayé pour ce versement
            const [unpaidStudents] = await pool.query(
                `SELECT 
                    sib.*,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone,
                    li.installment_number,
                    li.due_date,
                    li.amount as installment_amount
                FROM student_installment_balances sib
                JOIN students s ON sib.student_id = s.id
                JOIN level_installments li ON sib.level_installment_id = li.id
                WHERE sib.level_installment_id = ? 
                AND sib.school_year = ?
                AND sib.balance > 0
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''`, [installment_id, selectedSchoolYear]
            );

            if (unpaidStudents.length === 0) {
                return res.json({
                    message: 'Aucun étudiant avec solde impayé trouvé pour ce versement',
                    total_unpaid: 0,
                    emails_sent: 0,
                    emails_failed: 0
                });
            }

            let emailsSent = 0;
            let emailsFailed = 0;
            const failedEmails = [];

            for (const student of unpaidStudents) {
                try {
                    const daysOverdue = Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24));

                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: student.parent_email,
                        subject: `Relance de paiement - Versement ${installment.installment_number} (${daysOverdue} jour(s) de retard)`,
                        html: `
                            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                                <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
                                    <h2 style="color: #dc3545; margin-bottom: 20px;">⚠️ Relance de paiement</h2>
                                    
                                    <p>Bonjour ${student.parent_first_name || 'Parent'},</p>
                                    
                                    <p>Nous vous rappelons que le <strong>versement ${installment.installment_number}</strong> 
                                    pour votre enfant <strong>${student.first_name} ${student.last_name}</strong> 
                                    (classe ${installment.class_name}) n'est pas encore entièrement acquitté.</p>
                                    
                                    <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
                                        <h3 style="color: #856404; margin-top: 0;">📋 Détails du versement :</h3>
                                        <ul style="color: #856404;">
                                            <li><strong>Montant total du versement :</strong> ${Number(installment.installment_amount).toLocaleString('fr-FR')} F CFA</li>
                                            <li><strong>Montant déjà payé :</strong> ${Number(student.amount_paid).toLocaleString('fr-FR')} F CFA</li>
                                            <li><strong>Montant restant à payer :</strong> ${Number(student.balance).toLocaleString('fr-FR')} F CFA</li>
                                            <li><strong>Date d'échéance :</strong> ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                            <li><strong>Jours de retard :</strong> ${daysOverdue} jour(s)</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="color: #dc3545; font-weight: bold;">
                                        ⚠️ Merci de régulariser cette situation dans les plus brefs délais pour éviter 
                                        des complications administratives.
                                    </p>
                                    
                                    <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                                    
                                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                        <p style="color: #6c757d; font-size: 14px;">
                                            Cordialement,<br>
                                            <strong>L'équipe administrative</strong><br>
                                            ${process.env.SCHOOL_NAME || 'École'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;

                    console.log(`[RELANCE] Email envoyé à ${student.parent_email} pour ${student.first_name} ${student.last_name}`);

                } catch (emailError) {
                    console.error(`[RELANCE] Erreur lors de l'envoi de l'email à ${student.parent_email}:`, emailError);
                    emailsFailed++;
                    failedEmails.push({
                        email: student.parent_email,
                        student: `${student.first_name} ${student.last_name}`,
                        error: emailError.message
                    });
                }
            }

            res.json({
                message: 'Relances envoyées avec succès',
                installment_number: installment.installment_number,
                class_name: installment.class_name,
                total_unpaid: unpaidStudents.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed,
                failed_emails: failedEmails
            });

        } catch (error) {
            console.error('Erreur lors de l\'envoi des relances:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Fonction pour corriger automatiquement les versements incorrects
    fixIncorrectInstallments: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            const result = await fixIncorrectInstallmentsForAllStudents(selectedSchoolYear);

            res.json({
                message: `${result.corrected_count} étudiants corrigés avec succès`,
                corrected_count: result.corrected_count,
                total_incorrect: result.total_incorrect,
                school_year: selectedSchoolYear
            });

        } catch (error) {
            console.error('Erreur lors de la correction des versements:', error);
            res.status(500).json({ message: error.message });
        }
    }
};

// Fonction pour mettre à jour les soldes des étudiants basés sur les paiements réels
async function updateStudentInstallmentBalancesFromPayments(studentId, classId, schoolYear) {
    try {
        // Récupérer tous les paiements de versements pour cet étudiant
        const [payments] = await pool.query(`
            SELECT ip.level_installment_id, SUM(ip.amount_paid) as total_paid
            FROM installment_payments ip
            JOIN level_installments li ON ip.level_installment_id = li.id
            JOIN classes c ON li.level_id = c.level_id
            WHERE ip.student_id = ? AND ip.school_year = ? AND c.id = ?
            GROUP BY ip.level_installment_id
        `, [studentId, schoolYear, classId]);

        // Mettre à jour chaque solde basé sur les paiements réels
        for (const payment of payments) {
            await pool.query(`
                UPDATE student_installment_balances 
                SET amount_paid = ?, 
                    balance = total_amount - ?, 
                    last_payment_date = NOW(),
                    updated_at = NOW()
                WHERE student_id = ? 
                AND level_installment_id = ? 
                AND school_year = ?
            `, [payment.total_paid, payment.total_paid, studentId, payment.level_installment_id, schoolYear]);
        }

        // Marquer les versements en retard
        await pool.query(`
            UPDATE student_installment_balances sib
            JOIN level_installments li ON sib.level_installment_id = li.id
            SET sib.is_overdue = 1
            WHERE sib.student_id = ? 
            AND sib.school_year = ?
            AND li.due_date < CURDATE() 
            AND sib.balance > 0
        `, [studentId, schoolYear]);

        // Désactiver les versements qui ne sont plus en retard
        await pool.query(`
            UPDATE student_installment_balances sib
            JOIN level_installments li ON sib.level_installment_id = li.id
            SET sib.is_overdue = 0
            WHERE sib.student_id = ? 
            AND sib.school_year = ?
            AND (li.due_date >= CURDATE() OR sib.balance = 0)
        `, [studentId, schoolYear]);

        console.log(`[DEBUG] Soldes mis à jour pour l'étudiant ${studentId} avec ${payments.length} paiements`);
    } catch (error) {
        console.error(`[ERROR] Erreur lors de la mise à jour des soldes pour l'étudiant ${studentId}:`, error);
        throw error;
    }
}

// Fonction pour corriger automatiquement les versements incorrects
async function fixIncorrectInstallmentsForAllStudents(schoolYear) {
    try {
        // Identifier les étudiants avec des versements incorrects
        const [incorrectStudents] = await pool.query(`
            SELECT DISTINCT
                s.id as student_id,
                s.first_name,
                s.last_name,
                sa.is_assigned,
                CASE 
                    WHEN sa.is_assigned = 1 THEN 'assigned'
                    WHEN sa.is_assigned = 0 THEN 'non_assigned'
                    ELSE 'non_assigned'
                END as correct_payment_type,
                COUNT(CASE WHEN li.payment_type != CASE 
                    WHEN sa.is_assigned = 1 THEN 'assigned'
                    WHEN sa.is_assigned = 0 THEN 'non_assigned'
                    ELSE 'non_assigned'
                END THEN 1 END) as incorrect_installments
            FROM students s
            LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = ?
            JOIN student_installment_balances sib ON s.id = sib.student_id AND sib.school_year = ?
            JOIN level_installments li ON sib.level_installment_id = li.id
            WHERE sib.school_year = ?
            GROUP BY s.id, s.first_name, s.last_name, sa.is_assigned
            HAVING incorrect_installments > 0
        `, [schoolYear, schoolYear, schoolYear]);

        if (incorrectStudents.length === 0) {
            console.log(`[DEBUG] Aucun étudiant avec des versements incorrects trouvé pour l'année ${schoolYear}`);
            return { corrected_count: 0, total_incorrect: 0 };
        }

        let correctedCount = 0;

        // Corriger chaque étudiant
        for (const student of incorrectStudents) {
            try {
                // Récupérer la classe de l'étudiant
                const [enrollment] = await pool.query(`
                    SELECT class_id FROM enrollments 
                    WHERE student_id = ? AND school_year = ? AND status = 'active'
                `, [student.student_id, schoolYear]);

                if (enrollment.length > 0) {
                    // Recréer les versements corrects
                    await createStudentInstallmentBalancesManually(
                        student.student_id,
                        enrollment[0].class_id,
                        schoolYear
                    );
                    correctedCount++;
                    console.log(`[DEBUG] Versements corrigés pour l'étudiant ${student.student_id} (${student.first_name} ${student.last_name})`);
                }
            } catch (error) {
                console.error(`[DEBUG] Erreur lors de la correction de l'étudiant ${student.student_id}:`, error);
            }
        }

        console.log(`[DEBUG] ${correctedCount} étudiants corrigés sur ${incorrectStudents.length} incorrects`);
        return { corrected_count: correctedCount, total_incorrect: incorrectStudents.length };
    } catch (error) {
        console.error('Erreur lors de la correction des versements:', error);
        throw error;
    }
}

module.exports = installmentController;