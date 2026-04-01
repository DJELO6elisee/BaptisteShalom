const pool = require('../config/database');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

const classController = {
    // Obtenir toutes les classes
    getAllClasses: async(req, res) => {
        try {
            const { school_year } = req.query;
            let query = `
                SELECT 
                    c.*,
                    l.display_name as level,
                    l.name as level_code,
                    l.amount as level_amount,
                    l.amount_non_assigned as level_amount_non_assigned,
                    COUNT(CASE WHEN e.student_id IS NOT NULL THEN e.student_id END) as students_count,
                    CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                LEFT JOIN enrollments e ON c.id = e.class_id AND e.status = 'active'`;

            const params = [];
            if (school_year) {
                query += ' AND e.school_year = ?';
                params.push(school_year);
            }

            query += `
                LEFT JOIN teachers t ON c.main_teacher_id = t.id
                GROUP BY c.id
                ORDER BY l.order_index, c.name
            `;
            const [classes] = await pool.query(query, params);

            // Convertir le montant en nombre pour chaque classe
            const formattedClasses = classes.map(cls => ({
                ...cls,
                level_amount: cls.level_amount ? Number(cls.level_amount) : null,
                level_amount_non_assigned: cls.level_amount_non_assigned ? Number(cls.level_amount_non_assigned) : 0
            }));

            res.json(formattedClasses);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir une classe par ID
    getClassById: async(req, res) => {
        try {
            const [class_] = await pool.query(`
                SELECT c.*, l.display_name as level, l.name as level_code, l.amount as level_amount, l.amount_non_assigned as level_amount_non_assigned, CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                LEFT JOIN teachers t ON c.main_teacher_id = t.id
                WHERE c.id = ?
            `, [req.params.id]);

            if (class_.length === 0) {
                return res.status(404).json({ message: 'Classe non trouvée' });
            }

            // Convertir le montant en nombre
            const formattedClass = {
                ...class_[0],
                level_amount: class_[0].level_amount ? Number(class_[0].level_amount) : null,
                level_amount_non_assigned: class_[0].level_amount_non_assigned ? Number(class_[0].level_amount_non_assigned) : 0
            };

            res.json(formattedClass);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Vérifier si un montant existe déjà pour un niveau
    checkAmountForLevel: async(req, res) => {
        const { level, excludeId } = req.query;
        try {
            let query = `
                SELECT c.id, c.name, l.amount as level_amount, l.display_name as level_name
                FROM classes c
                JOIN levels l ON c.level_id = l.id
                WHERE l.name = ?
            `;
            let params = [level];

            if (excludeId) {
                query += ' AND c.id != ?';
                params.push(excludeId);
            }

            const [existingClasses] = await pool.query(query, params);
            res.json(existingClasses);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Créer une nouvelle classe
    createClass: async(req, res) => {
        const {
            name,
            level,
            academic_year,
            principal_teacher,
            installments = [] // Nouveau: versements personnalisés
        } = req.body;

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer l'ID du niveau
            const [levelInfo] = await connection.query(
                'SELECT id, name, display_name, amount, amount_non_assigned FROM levels WHERE name = ?', [level]
            );

            if (levelInfo.length === 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Niveau ${level} non trouvé`
                });
            }

            const levelId = levelInfo[0].id;
            const levelAmount = levelInfo[0].amount;
            const levelAmountNonAssigned = levelInfo[0].amount_non_assigned;

            // Vérifier si des classes existent déjà pour ce niveau
            const [existingClasses] = await connection.query(
                'SELECT id, name FROM classes WHERE level_id = ?', [levelId]
            );

            if (existingClasses.length > 0) {
                // Les montants sont maintenant gérés au niveau des niveaux, pas des classes
                console.log(`Classes existantes trouvées pour le niveau ${levelInfo[0].display_name}`);
            }

            // Vérifier s'il y a déjà des versements pour ce niveau
            const [existingInstallments] = await connection.query(
                `SELECT li.* FROM level_installments li 
                 WHERE li.level_id = ?`, [levelId]
            );

            if (existingInstallments.length > 0) {
                // Créer la nouvelle classe
                const [result] = await connection.query(
                    'INSERT INTO classes (name, level_id, academic_year, main_teacher_id) VALUES (?, ?, ?, ?)', [name, levelId, academic_year, principal_teacher || null]
                );

                const newClassId = result.insertId;

                // Copier les versements du niveau vers la classe
                for (const installment of existingInstallments) {
                    await connection.query(
                        `INSERT INTO installments 
                        (class_id, payment_type, installment_number, amount, due_date, percentage) 
                        VALUES (?, ?, ?, ?, ?, ?)`, [newClassId, installment.payment_type, installment.installment_number,
                            installment.amount, installment.due_date, installment.percentage
                        ]
                    );
                }

                await connection.commit();
                return res.status(201).json({
                    id: newClassId,
                    message: 'Classe créée avec succès et versements récupérés automatiquement du niveau',
                    installments_copied: existingInstallments.length
                });
            }

            // Créer la classe
            const [result] = await connection.query(
                'INSERT INTO classes (name, level_id, academic_year, main_teacher_id) VALUES (?, ?, ?, ?)', [name, levelId, academic_year, principal_teacher || null]
            );

            const classId = result.insertId;

            // Si des versements personnalisés sont fournis, les créer
            if (installments && installments.length > 0) {
                for (const installment of installments) {
                    const { payment_type, installment_number, amount: installment_amount, due_date, percentage } = installment;

                    // Validation des données
                    if (!payment_type || !installment_number || !installment_amount || !due_date || !percentage) {
                        await connection.rollback();
                        return res.status(400).json({
                            message: 'Tous les champs sont requis pour chaque versement: payment_type, installment_number, amount, due_date, percentage'
                        });
                    }

                    // Vérifier que le type de paiement correspond au montant du niveau
                    if (payment_type === 'assigned' && (!levelAmount || levelAmount <= 0)) {
                        await connection.rollback();
                        return res.status(400).json({
                            message: 'Impossible de créer des versements pour les étudiants affectés car le montant affecté n\'est pas défini pour ce niveau'
                        });
                    }

                    if (payment_type === 'non_assigned' && (!levelAmountNonAssigned || levelAmountNonAssigned <= 0)) {
                        await connection.rollback();
                        return res.status(400).json({
                            message: 'Impossible de créer des versements pour les étudiants non affectés car le montant non affecté n\'est pas défini pour ce niveau'
                        });
                    }

                    await connection.query(
                        `INSERT INTO installments 
                        (class_id, payment_type, installment_number, amount, due_date, percentage) 
                        VALUES (?, ?, ?, ?, ?, ?)`, [classId, payment_type, installment_number, installment_amount, due_date, percentage]
                    );
                }
            } else {
                // Créer automatiquement les versements par défaut si aucun n'est fourni
                if (levelAmount && levelAmount > 0) {
                    await connection.query(
                        'CALL CreateDefaultInstallments(?, ?)', [classId, 'assigned']
                    );
                }
                if (levelAmountNonAssigned && levelAmountNonAssigned > 0) {
                    await connection.query(
                        'CALL CreateDefaultInstallments(?, ?)', [classId, 'non_assigned']
                    );
                }
            }

            await connection.commit();

            res.status(201).json({
                id: classId,
                message: installments && installments.length > 0 ?
                    'Classe créée avec succès et versements personnalisés générés' : 'Classe créée avec succès et versements par défaut générés automatiquement'
            });
        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la création de la classe:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Mettre à jour une classe
    updateClass: async(req, res) => {
        const { name, level, academic_year, principal_teacher, installments } = req.body;
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer l'ID du niveau
            const [levelInfo] = await connection.query(
                'SELECT id, name, display_name FROM levels WHERE name = ?', [level]
            );

            if (levelInfo.length === 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Niveau ${level} non trouvé`
                });
            }

            const levelId = levelInfo[0].id;

            // Vérifier si des classes existent déjà pour ce niveau (exclure la classe actuelle)
            const [existingClasses] = await connection.query(
                'SELECT id, name FROM classes WHERE level_id = ? AND id != ?', [levelId, req.params.id]
            );
            if (existingClasses.length > 0) {
                // Les montants sont maintenant gérés au niveau des niveaux, pas des classes
                console.log(`Classes existantes trouvées pour le niveau ${levelInfo[0].display_name}`);
            }

            // Mettre à jour les informations de base de la classe
            await connection.query(
                'UPDATE classes SET name = ?, level_id = ?, academic_year = ?, main_teacher_id = ? WHERE id = ?', [name, levelId, academic_year, principal_teacher || null, req.params.id]
            );

            // Si des modalités de paiement sont fournies, les mettre à jour
            if (installments && Array.isArray(installments) && installments.length > 0) {
                console.log('[UPDATE CLASS] Mise à jour des modalités de paiement:', installments);

                // Supprimer les anciennes modalités pour cette classe
                await connection.query(
                    'DELETE FROM installments WHERE class_id = ?', [req.params.id]
                );

                // Insérer les nouvelles modalités
                for (const installment of installments) {
                    if (installment.payment_type && installment.installment_number && installment.amount && installment.due_date) {
                        await connection.query(
                            `INSERT INTO installments 
                            (class_id, payment_type, installment_number, amount, due_date, percentage) 
                            VALUES (?, ?, ?, ?, ?, ?)`, [
                                req.params.id,
                                installment.payment_type,
                                installment.installment_number,
                                installment.amount,
                                installment.due_date,
                                installment.percentage || 0,
                            ]
                        );
                    }
                }

                console.log('[UPDATE CLASS] Modalités de paiement mises à jour avec succès');
            }

            await connection.commit();
            res.json({ message: 'Classe mise à jour avec succès' });
        } catch (error) {
            await connection.rollback();
            console.error('[UPDATE CLASS] Erreur:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Récupérer les modalités de paiement par défaut pour un niveau
    getDefaultPaymentModalitiesForLevel: async(req, res) => {
        const { level } = req.params;

        try {
            // Récupérer l'ID du niveau
            const [levelInfo] = await pool.query(
                'SELECT id, name, display_name FROM levels WHERE name = ?', [level]
            );

            if (levelInfo.length === 0) {
                return res.json({
                    level: level,
                    has_default_modalities: false,
                    message: 'Niveau non trouvé'
                });
            }

            const levelId = levelInfo[0].id;

            // Récupérer les modalités de paiement du niveau
            const [existingModalities] = await pool.query(
                `SELECT 
                    li.id,
                    li.level_id,
                    li.payment_type,
                    li.installment_number,
                    li.amount,
                    DATE_FORMAT(li.due_date, '%Y-%m-%d') as due_date,
                    li.percentage,
                    l.display_name as level_name
                FROM level_installments li
                JOIN levels l ON li.level_id = l.id
                WHERE li.level_id = ?
                ORDER BY li.payment_type, li.installment_number`, [levelId]
            );

            if (existingModalities.length === 0) {
                return res.json({
                    level: level,
                    has_default_modalities: false,
                    message: 'Aucune modalité de paiement trouvée pour ce niveau'
                });
            }

            // Grouper les modalités par type de paiement
            const assignedModalities = existingModalities
                .filter(m => m.payment_type === 'assigned')
                .map(modality => ({
                    ...modality,
                    due_date: modality.due_date ? new Date(modality.due_date).toISOString().split('T')[0] : ''
                }));

            const nonAssignedModalities = existingModalities
                .filter(m => m.payment_type === 'non_assigned')
                .map(modality => ({
                    ...modality,
                    due_date: modality.due_date ? new Date(modality.due_date).toISOString().split('T')[0] : ''
                }));

            // Log pour déboguer
            console.log('[DEBUG] Modalités récupérées depuis le niveau:', {
                level,
                level_id: levelId,
                level_name: levelInfo[0].display_name,
                total_modalities: existingModalities.length,
                assigned_count: assignedModalities.length,
                non_assigned_count: nonAssignedModalities.length
            });

            res.json({
                level: level,
                has_default_modalities: true,
                reference_class: levelInfo[0].display_name,
                reference_class_id: levelId,
                assigned_modalities: assignedModalities,
                non_assigned_modalities: nonAssignedModalities,
                message: `Modalités de paiement récupérées depuis le niveau ${levelInfo[0].display_name}`
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des modalités par défaut:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Autres méthodes existantes...
    // (garder les autres méthodes comme elles sont, elles n'utilisent pas les champs supprimés)

    // Publier l'emploi du temps pour une classe
    publishTimetable: async(req, res) => {
        const classId = req.params.id;
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // 1. Mettre à jour la classe pour marquer l'emploi du temps comme publié
            await connection.query(
                'UPDATE classes SET timetable_published = 1 WHERE id = ?', [classId]
            );

            // 2. Récupérer le nom de la classe pour la notification
            const [classInfo] = await connection.query('SELECT name FROM classes WHERE id = ?', [classId]);
            const className = classInfo.length > 0 ? classInfo[0].name : 'votre classe';

            // 3. Créer une notification unique pour la classe
            const notificationTitle = `Emploi du temps publié`;
            const notificationMessage = `L'emploi du temps pour la classe de ${className} est maintenant disponible.`;

            await connection.query(
                'INSERT INTO notifications (title, message, type, class_id) VALUES (?, ?, ?, ?)', [notificationTitle, notificationMessage, 'class', classId]
            );

            await connection.commit();
            res.json({ message: `Emploi du temps publié et notifié à la classe.` });
        } catch (error) {
            await connection.rollback();
            console.error("Erreur lors de la publication de l'emploi du temps:", error);
            res.status(500).json({ message: "Erreur lors de la publication de l'emploi du temps." });
        } finally {
            connection.release();
        }
    },

    // Supprimer une classe
    deleteClass: async(req, res) => {
        try {
            await pool.query('DELETE FROM classes WHERE id = ?', [req.params.id]);
            res.json({ message: 'Classe supprimée avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les étudiants d'une classe
    getClassStudents: async(req, res) => {
        try {
            let query = `
                SELECT s.*, u.email, CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                FROM students s
                JOIN users u ON s.user_id = u.id
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN teachers t ON c.main_teacher_id = t.id
                WHERE e.class_id = ? AND e.status = 'active'
            `;
            const params = [req.params.id];
            if (req.query.school_year) {
                query += ' AND e.school_year = ?';
                params.push(req.query.school_year);
            }
            const [students] = await pool.query(query, params);
            res.json(students);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Inscrire un étudiant à une classe
    enrollStudent: async(req, res) => {
        const { student_id } = req.body;
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            await connection.query(
                'INSERT INTO enrollments (student_id, class_id, enrollment_date, created_by) VALUES (?, ?, CURRENT_DATE, ?)', [student_id, req.params.id, req.user.id]
            );

            // Créer automatiquement les soldes des versements pour cet étudiant
            try {
                const currentSchoolYear = require('../config/schoolYear').getCurrentSchoolYear();
                await connection.query(
                    'CALL CreateStudentInstallmentBalances(?, ?, ?)', [student_id, req.params.id, currentSchoolYear]
                );
                console.log('=== [DEBUG] Soldes des versements créés automatiquement lors de l\'inscription via classe');
            } catch (error) {
                console.error('=== [DEBUG] Erreur lors de la création des soldes des versements:', error);
                // Ne pas faire échouer l'inscription si la création des versements échoue
            }

            await connection.commit();
            res.status(201).json({ message: 'Étudiant inscrit avec succès' });
        } catch (error) {
            if (connection) await connection.rollback();
            res.status(500).json({ message: error.message });
        } finally {
            if (connection) connection.release();
        }
    },

    // Obtenir les versements d'une classe
    getClassInstallments: async(req, res) => {
        try {
            const classId = req.params.id;
            const { payment_type, school_year } = req.query;

            let query = `
                SELECT i.*, c.name as class_name
                FROM installments i
                JOIN classes c ON i.class_id = c.id
                WHERE i.class_id = ?
            `;
            const params = [classId];

            if (payment_type) {
                query += ' AND i.payment_type = ?';
                params.push(payment_type);
            }

            query += ' ORDER BY i.installment_number';

            const [installments] = await pool.query(query, params);

            // Si aucun versement trouvé, proposer de créer les versements par défaut
            if (installments.length === 0) {
                const [classInfo] = await pool.query(
                    'SELECT name FROM classes WHERE id = ?', [classId]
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
    }
};

module.exports = classController;