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
            const { school_year, level_id } = req.query;
            console.log('=== DEBUG getAllClasses ===');
            console.log('school_year:', school_year);
            console.log('level_id:', level_id);

            // Requête simplifiée pour tester le filtrage par niveau
            let query;
            const params = [];

            if (level_id) {
                // Requête simple avec filtre par niveau
                query = `
                    SELECT 
                        c.id,
                        c.name,
                        c.level_id,
                        l.display_name as level,
                        l.name as level_code
                    FROM classes c
                    LEFT JOIN levels l ON c.level_id = l.id
                    WHERE c.level_id = ?
                    ORDER BY c.name
                `;
                params.push(level_id);
            } else {
                // Requête complète sans filtre
                query = `
                    SELECT 
                        c.*,
                        l.display_name as level,
                        l.name as level_code,
                        l.amount as level_amount,
                        l.amount_non_assigned as level_amount_non_assigned,
                        l.registration_fee_assigned,
                        l.registration_fee_non_assigned,
                        COUNT(CASE WHEN e.student_id IS NOT NULL THEN e.student_id END) as students_count,
                        CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                    FROM classes c
                    LEFT JOIN levels l ON c.level_id = l.id
                    LEFT JOIN enrollments e ON c.id = e.class_id AND e.status = 'active'
                    LEFT JOIN teachers t ON c.main_teacher_id = t.id
                    GROUP BY c.id
                    ORDER BY l.order_index, c.name
                `;

                if (school_year) {
                    query = `
                        SELECT 
                            c.*,
                            l.display_name as level,
                            l.name as level_code,
                            l.amount as level_amount,
                            l.amount_non_assigned as level_amount_non_assigned,
                            l.registration_fee_assigned,
                            l.registration_fee_non_assigned,
                            COUNT(CASE WHEN e.student_id IS NOT NULL THEN e.student_id END) as students_count,
                            CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
                        FROM classes c
                        LEFT JOIN levels l ON c.level_id = l.id
                        LEFT JOIN enrollments e ON c.id = e.class_id AND e.status = 'active' AND e.school_year = ?
                        LEFT JOIN teachers t ON c.main_teacher_id = t.id
                        GROUP BY c.id
                        ORDER BY l.order_index, c.name
                    `;
                    params.push(school_year);
                }
            }

            console.log('Final query:', query);
            console.log('Params:', params);

            const [classes] = await pool.query(query, params);
            console.log('Classes found:', classes.length);
            console.log('Classes data:', classes);

            // Convertir le montant en nombre pour chaque classe
            const formattedClasses = classes.map(cls => ({
                ...cls,
                level_amount: cls.level_amount ? Number(cls.level_amount) : null,
                level_amount_non_assigned: cls.level_amount_non_assigned ? Number(cls.level_amount_non_assigned) : 0,
                registration_fee_assigned: cls.registration_fee_assigned ? Number(cls.registration_fee_assigned) : null,
                registration_fee_non_assigned: cls.registration_fee_non_assigned ? Number(cls.registration_fee_non_assigned) : null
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
                SELECT c.*, l.display_name as level, l.name as level_code, l.amount as level_amount, l.amount_non_assigned as level_amount_non_assigned, l.registration_fee_assigned, l.registration_fee_non_assigned, CONCAT(t.first_name, ' ', t.last_name) as principal_teacher_name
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
                level_amount_non_assigned: class_[0].level_amount_non_assigned ? Number(class_[0].level_amount_non_assigned) : 0,
                registration_fee_assigned: class_[0].registration_fee_assigned ? Number(class_[0].registration_fee_assigned) : null,
                registration_fee_non_assigned: class_[0].registration_fee_non_assigned ? Number(class_[0].registration_fee_non_assigned) : null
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
                SELECT c.id, c.name, l.amount as level_amount, l.amount_non_assigned as level_amount_non_assigned, l.registration_fee_assigned, l.registration_fee_non_assigned, l.display_name as level_name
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

    // Récupérer les modalités de paiement par niveau
    getPaymentModalitiesForLevel: async(req, res) => {
        try {
            const { level_name } = req.params;

            // Récupérer les modalités de paiement du niveau
            const [levelInstallments] = await pool.query(`
                SELECT 
                    li.*,
                    l.name as level_name,
                    l.display_name as level_display_name
                FROM level_installments li
                JOIN levels l ON li.level_id = l.id
                WHERE l.name = ?
                ORDER BY li.payment_type, li.installment_number
            `, [level_name]);

            // Séparer les modalités par type
            const assignedModalities = levelInstallments.filter(m => m.payment_type === 'assigned');
            const nonAssignedModalities = levelInstallments.filter(m => m.payment_type === 'non_assigned');

            // Récupérer les informations du niveau
            const [levelInfo] = await pool.query(`
                SELECT id, name, display_name, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned
                FROM levels
                WHERE name = ?
            `, [level_name]);

            res.json({
                level: levelInfo[0] || null,
                assigned_modalities: assignedModalities,
                non_assigned_modalities: nonAssignedModalities,
                has_default_modalities: levelInstallments.length > 0,
                reference_class: levelInfo[0] ? levelInfo[0].display_name : level_name
            });
        } catch (error) {
            console.error('Erreur lors de la récupération des modalités par niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer une nouvelle classe
    createClass: async(req, res) => {
        const {
            name,
            level,
            academic_year,
            principal_teacher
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

            // Vérifier s'il y a des modalités de paiement définies pour ce niveau
            const [existingInstallments] = await connection.query(
                `SELECT li.* FROM level_installments li 
                 WHERE li.level_id = ?`, [levelId]
            );

            // Créer la nouvelle classe
            const [result] = await connection.query(
                'INSERT INTO classes (name, level_id, academic_year, main_teacher_id) VALUES (?, ?, ?, ?)', [name, levelId, academic_year, principal_teacher || null]
            );

            const newClassId = result.insertId;

            // Si le niveau a des modalités définies, les copier vers la classe
            if (existingInstallments.length > 0) {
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
                    message: 'Classe créée avec succès. Les modalités de paiement ont été automatiquement assignées depuis le niveau.',
                    installments_copied: existingInstallments.length
                });
            } else {
                // Aucune modalité définie pour ce niveau
                await connection.commit();
                return res.status(201).json({
                    id: newClassId,
                    message: 'Classe créée avec succès. Aucune modalité de paiement définie pour ce niveau. Veuillez configurer les modalités dans la page "Gestion des Niveaux".'
                });
            }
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
        const { name, level, academic_year, principal_teacher } = req.body;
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

            // Mettre à jour les informations de base de la classe
            await connection.query(
                'UPDATE classes SET name = ?, level_id = ?, academic_year = ?, main_teacher_id = ? WHERE id = ?', [name, levelId, academic_year, principal_teacher || null, req.params.id]
            );

            await connection.commit();
            res.json({ message: 'Classe mise à jour avec succès. Les modalités de paiement sont gérées au niveau des niveaux.' });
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

    // Obtenir les données des étudiants avec moyennes et rangs pour Excel
    getClassStudentsGrades: async(req, res) => {
        try {
            const { school_year, trimester } = req.query;
            const classId = req.params.id;

            console.log('=== DEBUG getClassStudentsGrades ===');
            console.log('classId:', classId);
            console.log('school_year:', school_year);
            console.log('trimester:', trimester);
            console.log('school_year type:', typeof school_year);
            console.log('trimester type:', typeof trimester);

            if (!school_year || !trimester) {
                return res.status(400).json({ message: 'Année scolaire et trimestre requis' });
            }

            // Vérifier que le trimestre existe
            const [trimesterData] = await pool.query(
                'SELECT id, name FROM trimesters WHERE id = ?', [trimester]
            );

            console.log('trimesterData:', trimesterData);

            if (trimesterData.length === 0) {
                return res.status(404).json({ message: 'Trimestre non trouvé' });
            }

            const trimesterName = trimesterData[0].name;
            console.log('trimesterName:', trimesterName);

            // Utiliser directement school_year (pas besoin de récupérer depuis school_years)
            console.log('school_year (direct):', school_year);

            // D'abord, vérifier s'il y a des étudiants dans cette classe
            const [studentsInClass] = await pool.query(`
                SELECT 
                    s.id,
                    COALESCE(s.registration_number, CONCAT('STU-', s.id)) as matricule,
                    s.first_name,
                    s.last_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                WHERE e.class_id = ? 
                    AND e.status = 'active'
                    AND e.school_year = ?
            `, [classId, school_year]);

            console.log('studentsInClass:', studentsInClass);

            // Vérifier s'il y a des notes pour cette classe/trimestre
            const [gradesInClass] = await pool.query(`
                SELECT DISTINCT g.trimester_id, t.name as trimester_name, COUNT(*) as count
                FROM grades g
                LEFT JOIN trimesters t ON g.trimester_id = t.id
                WHERE g.class_id = ? 
                    AND g.school_year = ?
                    AND g.is_published = 1
                GROUP BY g.trimester_id, t.name
            `, [classId, school_year]);

            console.log('gradesInClass:', gradesInClass);

            // Vérifier directement les notes dans la table grades
            const [allGrades] = await pool.query(`
                SELECT 
                    g.student_id,
                    g.grade,
                    g.trimester_id,
                    g.school_year,
                    g.is_published,
                    s.first_name,
                    s.last_name
                FROM grades g
                LEFT JOIN students s ON g.student_id = s.id
                WHERE g.class_id = ? 
                    AND g.school_year = ?
                    AND g.trimester_id = ?
                    AND g.is_published = 1
                LIMIT 10
            `, [classId, school_year, trimester]);

            console.log('allGrades (sample):', allGrades);

            // Vérifier toutes les notes de cette classe (sans filtres)
            const [allGradesInClass] = await pool.query(`
                SELECT 
                    g.student_id,
                    g.grade,
                    g.trimester_id,
                    g.school_year,
                    g.is_published,
                    s.first_name,
                    s.last_name
                FROM grades g
                LEFT JOIN students s ON g.student_id = s.id
                WHERE g.class_id = ?
                LIMIT 20
            `, [classId]);

            console.log('allGradesInClass (all):', allGradesInClass);

            // Vérifier les années scolaires disponibles dans les notes
            const [availableSchoolYears] = await pool.query(`
                SELECT DISTINCT g.school_year, COUNT(*) as count
                FROM grades g
                WHERE g.class_id = ?
                GROUP BY g.school_year
            `, [classId]);

            console.log('availableSchoolYears in grades:', availableSchoolYears);

            // Vérifier les trimestres disponibles dans les notes
            const [availableTrimesters] = await pool.query(`
                SELECT DISTINCT g.trimester_id, t.name as trimester_name, COUNT(*) as count
                FROM grades g
                LEFT JOIN trimesters t ON g.trimester_id = t.id
                WHERE g.class_id = ?
                GROUP BY g.trimester_id, t.name
            `, [classId]);

            console.log('availableTrimesters in grades:', availableTrimesters);

            // Calculer les moyennes et rangs pour chaque étudiant
            const [studentsWithGrades] = await pool.query(`
                SELECT 
                    COALESCE(s.registration_number, CONCAT('STU-', s.id)) as matricule,
                    s.first_name,
                    s.last_name,
                    COALESCE(AVG(g.grade), 0) as average,
                    ROW_NUMBER() OVER (ORDER BY COALESCE(AVG(g.grade), 0) DESC) as rank
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN grades g ON s.id = g.student_id 
                    AND g.class_id = ? 
                    AND g.school_year = ? 
                    AND g.trimester_id = ?
                    AND g.is_published = 1
                WHERE e.class_id = ? 
                    AND e.status = 'active'
                    AND e.school_year = ?
                GROUP BY s.id, s.registration_number, s.first_name, s.last_name
                ORDER BY average DESC, s.first_name, s.last_name
            `, [classId, school_year, trimester, classId, school_year]);

            console.log('studentsWithGrades:', studentsWithGrades);

            res.json(studentsWithGrades);
        } catch (error) {
            console.error('Erreur lors de la récupération des données des étudiants:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les données détaillées des moyennes et rangs des étudiants d'une classe
    getClassStudentsDetailedGrades: async(req, res) => {
        try {
            const { school_year, trimester_id, trimester_name } = req.query;
            const classId = req.params.id;

            console.log('=== DEBUG getClassStudentsDetailedGrades ===');
            console.log('classId:', classId);
            console.log('school_year:', school_year);
            console.log('trimester_id:', trimester_id);
            console.log('trimester_name:', trimester_name);

            if (!school_year || !trimester_id) {
                return res.status(400).json({ message: 'Année scolaire et trimestre requis' });
            }

            // Vérifier que le trimestre existe
            const [trimesterData] = await pool.query(
                'SELECT id, name FROM trimesters WHERE id = ?', [trimester_id]
            );

            if (trimesterData.length === 0) {
                return res.status(404).json({ message: 'Trimestre non trouvé' });
            }

            // Récupérer les étudiants avec leurs moyennes générales et rangs
            const [studentsWithGrades] = await pool.query(`
                SELECT 
                    s.id as student_id,
                    COALESCE(s.registration_number, CONCAT('STU-', s.id)) as matricule,
                    s.first_name,
                    s.last_name,
                    COALESCE(AVG(g.grade), 0) as average,
                    ROW_NUMBER() OVER (ORDER BY COALESCE(AVG(g.grade), 0) DESC) as rank
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN grades g ON s.id = g.student_id 
                    AND g.class_id = ? 
                    AND g.school_year = ? 
                    AND g.trimester_id = ?
                    AND g.is_published = 1
                WHERE e.class_id = ? 
                    AND e.status = 'active'
                    AND e.school_year = ?
                GROUP BY s.id, s.registration_number, s.first_name, s.last_name
                ORDER BY average DESC, s.first_name, s.last_name
            `, [classId, school_year, trimester_id, classId, school_year]);

            console.log('studentsWithGrades:', studentsWithGrades);

            if (studentsWithGrades.length === 0) {
                console.log('Aucun étudiant trouvé avec des notes pour cette classe/trimestre');
                return res.json([]);
            }

            // Pour chaque étudiant, récupérer les détails par matière
            const studentsWithDetails = await Promise.all(studentsWithGrades.map(async(student) => {
                console.log(`Traitement de l'étudiant: ${student.matricule} (ID: ${student.student_id})`);
                // Récupérer les notes par matière avec coefficients et rangs
                const [subjectGrades] = await pool.query(`
                    SELECT 
                        sub.name as subject_name,
                        COALESCE(cs.coefficient, 1) as coefficient,
                        COALESCE(AVG(g.grade), 0) as average,
                        COALESCE(AVG(g.grade), 0) * COALESCE(cs.coefficient, 1) as weighted_average,
                        ROW_NUMBER() OVER (ORDER BY COALESCE(AVG(g.grade), 0) DESC) as rank,
                        CASE 
                            WHEN sub.name IN ('Français', 'Anglais', 'Philosophie', 'Histoire-Géographie', 'Éducation Civique') THEN 'LITTÉRAIRES'
                            WHEN sub.name IN ('Mathématique', 'Physique-Chimie', 'SVT', 'Sciences Physiques') THEN 'SCIENTIFIQUES'
                            ELSE 'AUTRES'
                        END as category
                    FROM subjects sub
                    LEFT JOIN class_subjects cs ON cs.class_id = ? AND cs.subject_id = sub.id
                    LEFT JOIN grades g ON sub.id = g.subject_id 
                        AND g.student_id = ? 
                        AND g.class_id = ? 
                        AND g.school_year = ? 
                        AND g.trimester_id = ?
                        AND g.is_published = 1
                    WHERE sub.id IN (
                        SELECT DISTINCT subject_id 
                        FROM grades 
                        WHERE class_id = ? 
                            AND school_year = ? 
                            AND trimester_id = ?
                            AND is_published = 1
                    )
                    GROUP BY sub.id, sub.name, cs.coefficient
                    ORDER BY category, sub.name
                `, [classId, student.student_id, classId, school_year, trimester_id, classId, school_year, trimester_id]);

                console.log(`Notes par matière pour ${student.matricule}:`, subjectGrades);

                // Calculer les totaux par catégorie
                const categories = {
                    'LITTÉRAIRES': { total_coefficient: 0, total_weighted: 0, count: 0 },
                    'SCIENTIFIQUES': { total_coefficient: 0, total_weighted: 0, count: 0 },
                    'AUTRES': { total_coefficient: 0, total_weighted: 0, count: 0 }
                };

                subjectGrades.forEach(subject => {
                    const cat = subject.category;
                    categories[cat].total_coefficient += subject.coefficient;
                    categories[cat].total_weighted += subject.weighted_average;
                    categories[cat].count += 1;
                });

                // Calculer les moyennes par catégorie
                const categoryAverages = {};
                Object.keys(categories).forEach(cat => {
                    if (categories[cat].total_coefficient > 0) {
                        categoryAverages[cat] = categories[cat].total_weighted / categories[cat].total_coefficient;
                    } else {
                        categoryAverages[cat] = 0;
                    }
                });

                // Calculer le total général
                const totalCoefficient = Object.values(categories).reduce((sum, cat) => sum + cat.total_coefficient, 0);
                const totalWeighted = Object.values(categories).reduce((sum, cat) => sum + cat.total_weighted, 0);

                return {
                    ...student,
                    subjects: subjectGrades,
                    total_coefficient: totalCoefficient,
                    total_weighted_average: totalWeighted,
                    category_averages: categoryAverages,
                    school_year: school_year,
                    trimester_id: parseInt(trimester_id),
                    trimester_name: trimesterData[0].name
                };
            }));

            console.log('studentsWithDetails count:', studentsWithDetails.length);
            console.log('First student details:', studentsWithDetails[0]);

            res.json(studentsWithDetails);
        } catch (error) {
            console.error('Erreur lors de la récupération des données détaillées des étudiants:', error);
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

    // Obtenir l'effectif d'une classe
    getClassEffectif: async(req, res) => {
        try {
            const { class_id, school_year } = req.query;

            if (!class_id) {
                return res.status(400).json({ message: "L'ID de la classe est requis." });
            }

            // Compter le nombre d'élèves inscrits dans la classe
            let query = `
                SELECT COUNT(DISTINCT e.student_id) as effectif
                FROM enrollments e
                WHERE e.class_id = ? AND e.status = 'active'
            `;

            const params = [class_id];
            if (school_year) {
                query += ' AND e.school_year = ?';
                params.push(school_year);
            }

            const [result] = await pool.query(query, params);
            const effectif = result[0].effectif;

            res.json({
                class_id: class_id,
                effectif: effectif,
                school_year: school_year || 'current'
            });
        } catch (error) {
            console.error('Erreur lors de la récupération de l\'effectif:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les cours d'une classe
    getClassCourses: async(req, res) => {
        try {
            const [courses] = await pool.query(`
                SELECT c.*, s.name as subject_name, t.first_name, t.last_name
                FROM courses c
                JOIN subjects s ON c.subject_id = s.id
                JOIN teachers t ON c.teacher_id = t.id
                WHERE c.class_id = ?
            `, [req.params.id]);
            res.json(courses);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir l'emploi du temps d'une classe
    getClassSchedule: async(req, res) => {
        try {
            const [schedule] = await pool.query(`
                SELECT s.*, c.name as course_name, sub.name as subject_name, t.first_name, t.last_name
                FROM schedules s
                JOIN courses c ON s.course_id = c.id
                JOIN subjects sub ON c.subject_id = sub.id
                JOIN teachers t ON c.teacher_id = t.id
                WHERE c.class_id = ?
                ORDER BY s.day_of_week, s.start_time
            `, [req.params.id]);
            res.json(schedule);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les professeurs d'une classe (via teacher_classes)
    getClassTeachers: async(req, res) => {
        try {
            const classId = req.params.id;
            const [teachers] = await pool.query(`
                SELECT t.id, t.first_name, t.last_name, t.email, tc.academic_year, tc.semester
                FROM teacher_classes tc
                JOIN teachers t ON tc.teacher_id = t.id
                WHERE tc.class_id = ?
            `, [classId]);
            res.json(teachers);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les professeurs d'une classe depuis la table schedule
    getClassTeachersFromSchedule: async(req, res) => {
        try {
            const classId = req.params.id;
            const { school_year } = req.query;

            let query = `
                SELECT DISTINCT 
                    t.id, 
                    t.first_name, 
                    t.last_name, 
                    t.email,
                    CONCAT(t.first_name, ' ', t.last_name) as full_name
                FROM schedules s
                JOIN teachers t ON s.teacher_id = t.id
                WHERE s.class_id = ?
            `;
            const params = [classId];

            if (school_year) {
                query += ' AND s.school_year = ?';
                params.push(school_year);
            }

            query += ' ORDER BY t.last_name, t.first_name';

            const [teachers] = await pool.query(query, params);
            res.json(teachers);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir tous les professeurs
    getAllTeachers: async(req, res) => {
        try {
            const [teachers] = await pool.query(`
                SELECT 
                    id, 
                    first_name, 
                    last_name, 
                    email,
                    CONCAT(first_name, ' ', last_name) as full_name
                FROM teachers
                ORDER BY last_name, first_name
            `);
            res.json(teachers);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les notes d'une classe pour une matière donnée
    getGradesForClass: async(req, res) => {
        const classId = req.params.id;
        const subjectId = req.query.subject_id;
        const schoolYear = req.query.school_year;

        try {
            // Requête modifiée pour inclure les informations sur les sous-matières
            let query = `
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
                    g.school_year,
                    g.trimester_id,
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
                WHERE g.class_id = ? AND g.subject_id = ?
            `;
            const params = [classId, subjectId];

            if (schoolYear) {
                query += ' AND g.school_year = ?';
                params.push(schoolYear);
            }

            query += ' ORDER BY g.semester, s.name, fss.name, g.created_at';

            console.log('[CLASS CONTROLLER] Récupération des notes avec sous-matières:', {
                classId,
                subjectId,
                schoolYear,
                query,
                params
            });

            const [grades] = await pool.query(query, params);

            // Ajouter teacher_name à chaque note
            const gradesWithTeacher = grades.map(grade => ({
                ...grade,
                teacher_name: grade.teacher_first_name && grade.teacher_last_name ?
                    `${grade.teacher_last_name} ${grade.teacher_first_name}` : null
            }));

            console.log('[CLASS CONTROLLER] Notes récupérées avec sous-matières:', gradesWithTeacher.length, 'notes');
            if (gradesWithTeacher.length > 0) {
                console.log('[CLASS CONTROLLER] Exemple de note avec sous-matière:', {
                    id: gradesWithTeacher[0].id,
                    student_id: gradesWithTeacher[0].student_id,
                    grade: gradesWithTeacher[0].grade,
                    semester: gradesWithTeacher[0].semester,
                    is_published: gradesWithTeacher[0].is_published,
                    subject_id: gradesWithTeacher[0].subject_id,
                    sub_subject_id: gradesWithTeacher[0].sub_subject_id,
                    sub_subject_name: gradesWithTeacher[0].sub_subject_name
                });
            }

            res.json(gradesWithTeacher);
        } catch (error) {
            console.error('[CLASS CONTROLLER] Erreur lors de la récupération des notes:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Désinscrire un étudiant d'une classe
    unenrollStudent: async(req, res) => {
        const { student_id } = req.body;
        try {
            await pool.query(
                'UPDATE enrollments SET status = "dropped" WHERE student_id = ? AND class_id = ?', [student_id, req.params.id]
            );
            res.json({ message: 'Étudiant désinscrit avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Notifier les étudiants d'une classe (notification interne, pas d'email)
    notifyStudents: async(req, res) => {
        const classId = req.params.id;
        const { semester } = req.body; // Optionnel
        try {
            // Ici tu pourrais créer une notification dans la table notifications, ou simplement répondre OK
            // Exemple : rien à faire, juste un accusé de réception
            res.json({ message: 'Notification interne : les étudiants verront leurs notes sur leur dashboard.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Erreur lors de la notification.' });
        }
    },

    // Transmettre notes & moyennes à l'admin
    submitToAdmin: async(req, res) => {
        const classId = req.params.id;
        try {
            // Récupérer les notes et moyennes de la classe
            const [grades] = await pool.query(`
                SELECT s.first_name, s.last_name, g.grade, g.semester, g.coefficient
                FROM grades g
                JOIN students s ON g.student_id = s.id
                WHERE g.class_id = ?
            `, [classId]);

            // Récupérer l'email de l'admin
            const [admins] = await pool.query(`SELECT email FROM users WHERE role = 'admin' LIMIT 1`);
            if (admins.length === 0) {
                return res.status(404).json({ message: "Aucun administrateur trouvé." });
            }
            const adminEmail = admins[0].email;

            let content = 'Notes et moyennes de la classe :\n\n';
            grades.forEach(g => {
                content += `${g.first_name} ${g.last_name} - Note: ${g.grade} (Coeff: ${g.coefficient || 1}) - ${g.semester}\n`;
            });

            await transporter.sendMail({
                from: `${process.env.SCHOOL_NAME || 'École Mon Établissement'} <${process.env.MAIL_USER}>`,
                to: adminEmail,
                subject: 'Transmission des notes et moyennes',
                text: content
            });

            res.json({ success: true, message: "Notes et moyennes transmises à l'administration." });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la transmission à l'administration." });
        }
    },

    // Publier les bulletins d'une classe pour un trimestre
    publishBulletins: async(req, res) => {
        const classId = req.params.id;
        const { semester, school_year } = req.body;
        const user_id = req.user.id;

        if (!semester || !school_year) {
            return res.status(400).json({ message: 'semester et school_year sont requis.' });
        }

        try {
            // Vérifier si les bulletins sont déjà publiés
            const [existingBulletins] = await pool.query(`
                SELECT COUNT(*) as count 
                FROM report_card_publications 
                WHERE class_id = ? AND trimester = ? AND school_year = ?
            `, [classId, semester, school_year]);

            if (existingBulletins[0].count > 0) {
                return res.status(400).json({
                    message: `Les bulletins pour ${semester} sont déjà publiés.`
                });
            }

            // Récupérer tous les étudiants de la classe
            const [students] = await pool.query(`
                SELECT DISTINCT s.id, s.first_name, s.last_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
            `, [classId, school_year]);

            if (students.length === 0) {
                return res.status(404).json({ message: 'Aucun étudiant trouvé dans cette classe.' });
            }

            // Publier les bulletins en utilisant report_card_publications
            await pool.query(`
                INSERT INTO report_card_publications (class_id, trimester, school_year, published, published_at, published_by)
                VALUES (?, ?, ?, TRUE, NOW(), ?)
                ON DUPLICATE KEY UPDATE published = TRUE, published_at = NOW(), published_by = ?
            `, [classId, semester, school_year, user_id, user_id]);

            res.json({
                message: `Bulletins du ${semester} publiés avec succès pour ${students.length} étudiant(s).`,
                publishedCount: students.length,
                semester: semester,
                school_year: school_year
            });

        } catch (error) {
            console.error('Erreur lors de la publication des bulletins:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Vérifier si les bulletins sont publiés pour une classe/trimestre
    checkBulletinsPublished: async(req, res) => {
        const classId = req.params.id;
        const { semester, school_year } = req.query;

        if (!semester || !school_year) {
            return res.status(400).json({ message: 'semester et school_year sont requis.' });
        }

        try {
            const [result] = await pool.query(`
                SELECT COUNT(*) as count, 
                       MIN(published_at) as first_published,
                       MAX(published_at) as last_published
                FROM report_card_publications 
                WHERE class_id = ? AND trimester = ? AND school_year = ?
            `, [classId, semester, school_year]);

            const isPublished = result[0].count > 0;

            res.json({
                isPublished: isPublished,
                publishedCount: result[0].count,
                firstPublished: result[0].first_published,
                lastPublished: result[0].last_published,
                semester: semester,
                school_year: school_year
            });

        } catch (error) {
            console.error('Erreur lors de la vérification des bulletins:', error);
            res.status(500).json({ message: error.message });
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
    },

    // Obtenir les années scolaires disponibles depuis les enrollments
    getAvailableSchoolYears: async(req, res) => {
        try {
            const [schoolYears] = await pool.query(`
                SELECT DISTINCT 
                    school_year as year,
                    school_year as name,
                    CASE 
                        WHEN school_year = '2024-2025' THEN 1 
                        ELSE 0 
                    END as is_active
                FROM enrollments 
                WHERE school_year IS NOT NULL AND school_year != ''
                ORDER BY school_year DESC
            `);

            // Ajouter un ID pour chaque année scolaire
            const formattedYears = schoolYears.map((year, index) => ({
                id: index + 1,
                year: year.year,
                name: year.name,
                is_active: year.is_active
            }));

            console.log('Available school years:', formattedYears);
            res.json(formattedYears);
        } catch (error) {
            console.error('Erreur lors de la récupération des années scolaires:', error);
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = classController;