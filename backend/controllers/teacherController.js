const pool = require('../config/database');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

// Générateur de code unique (8 caractères alphanumériques)
function generateUniqueCode(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < length; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Transporteur nodemailer (à adapter selon ta config)
const transporter = nodemailer.createTransport({
    service: 'gmail', // ou autre
    auth: {
        user: process.env.MAIL_USER, // à définir dans .env
        pass: process.env.MAIL_PASS
    }
});

const teacherController = {
    // Obtenir tous les professeurs
    getAllTeachers: async(req, res) => {
        console.log('[getAllTeachers] Appel reçu');
        try {
            const [teachers] = await pool.query(`
                SELECT 
                    t.id, t.first_name, t.last_name, t.email, t.phone, 
                    t.qualification, t.address, t.city, t.status, t.hire_date
                FROM teachers t
            `);
            console.log(`[getAllTeachers] Nombre de professeurs trouvés : ${teachers.length}`);
            // Pour chaque professeur, récupérer ses matières et ses classes
            for (const teacher of teachers) {
                const [subjects] = await pool.query(`
                    SELECT s.id, s.name FROM teacher_subjects ts
                    JOIN subjects s ON ts.subject_id = s.id
                    WHERE ts.teacher_id = ?
                `, [teacher.id]);
                teacher.subjects = subjects;
                const [classes] = await pool.query(`
                    SELECT DISTINCT c.id, c.name
                    FROM schedules s
                    JOIN classes c ON s.class_id = c.id
                    WHERE s.teacher_id = ?
                `, [teacher.id]);
                teacher.classes = classes;
                console.log(`[getAllTeachers] Professeur ${teacher.id} - ${teacher.last_name} ${teacher.first_name} : ${subjects.length} matières, ${classes.length} classes`);
            }
            res.json(teachers);
        } catch (error) {
            console.error('[getAllTeachers] Erreur :', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir un professeur par ID
    getTeacherById: async(req, res) => {
        try {
            const [teacherArr] = await pool.query(`
                SELECT 
                    t.id, t.first_name, t.last_name, t.email, t.phone, 
                    t.qualification, t.address, t.city, t.status, t.hire_date, t.user_id
                FROM teachers t
                WHERE t.id = ?
            `, [req.params.id]);

            if (teacherArr.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }
            const teacher = teacherArr[0];
            const schoolYear = req.query.school_year;
            if (schoolYear) {
                // Matières enseignées cette année (via schedules)
                const [subjects] = await pool.query(`
                    SELECT DISTINCT s.id, s.name
                    FROM schedules sch
                    JOIN subjects s ON sch.subject_id = s.id
                    WHERE sch.teacher_id = ? AND sch.school_year = ?
                `, [teacher.id, schoolYear]);
                teacher.subjects = subjects;
                // Classes enseignées cette année
                const [classes] = await pool.query(`
                    SELECT DISTINCT c.id, c.name
                    FROM schedules sch
                    JOIN classes c ON sch.class_id = c.id
                    WHERE sch.teacher_id = ? AND sch.school_year = ?
                `, [teacher.id, schoolYear]);
                teacher.classes = classes;
            } else {
                // Toutes matières
                const [subjects] = await pool.query(`
                SELECT s.id, s.name FROM teacher_subjects ts
                JOIN subjects s ON ts.subject_id = s.id
                WHERE ts.teacher_id = ?
            `, [teacher.id]);
                teacher.subjects = subjects;
                // Toutes classes
                const [classes] = await pool.query(`
                SELECT DISTINCT c.id, c.name
                FROM schedules s
                JOIN classes c ON s.class_id = c.id
                WHERE s.teacher_id = ?
            `, [teacher.id]);
                teacher.classes = classes;
            }
            res.json(teacher);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Créer un nouveau professeur
    createTeacher: async(req, res) => {
        const {
            first_name,
            last_name,
            email,
            phone,
            subject_ids, // tableau d'ids
            qualification,
            address,
            city
        } = req.body;

        // Génération d'un mot de passe par défaut (ex: nomdefamille123)
        const default_password = `${last_name.toLowerCase().replace(/\s/g, '')}123`;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(default_password, salt);

        // Génération du code unique
        let code;
        let isUnique = false;
        while (!isUnique) {
            code = generateUniqueCode();
            const [existing] = await pool.query('SELECT id FROM teachers WHERE code = ?', [code]);
            if (existing.length === 0) isUnique = true;
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // Créer l'utilisateura
            const [userResult] = await connection.query(
                'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, hashedPassword, 'teacher']
            );

            // Créer le professeur avec le code unique
            const [teacherResult] = await connection.query(
                `INSERT INTO teachers (
                    user_id, code, first_name, last_name, email, phone, 
                    qualification, address, city, hire_date, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), 'active')`, [
                    userResult.insertId, code, first_name, last_name, email, phone,
                    qualification, address, city
                ]
            );
            const teacherId = teacherResult.insertId;

            // Insérer les matières dans teacher_subjects
            if (Array.isArray(subject_ids)) {
                for (const sid of subject_ids) {
                    await connection.query('INSERT INTO teacher_subjects (teacher_id, subject_id) VALUES (?, ?)', [teacherId, sid]);
                }
            }

            await connection.commit();

            // Envoi du code par email
            await transporter.sendMail({
                from: `${process.env.SCHOOL_NAME || 'École Mon Établissement'} <${process.env.MAIL_USER}>`,
                to: email,
                subject: `Votre code d'accès à la plateforme - ${process.env.SCHOOL_NAME || 'École Mon Établissement'}`,
                text: `Bonjour ${first_name} ${last_name},

Bienvenue dans l'équipe pédagogique de ${process.env.SCHOOL_NAME || 'École Mon Établissement'} !

Votre code d'accès personnel à la plateforme est : ${code}

Ce code vous permettra de vous connecter à votre espace enseignant. Veuillez le conserver précieusement et ne pas le communiquer à d'autres personnes.

Pour vous connecter :
1. Rendez-vous sur la plateforme de l'école.
2. Utilisez votre adresse email et ce code comme identifiant de connexion.

Si vous avez la moindre question ou difficulté, n'hésitez pas à contacter le secrétariat.

Cordialement,
L'administration
${process.env.SCHOOL_NAME || 'École Mon Établissement'}
`
            });

            res.status(201).json({ message: 'Professeur créé avec succès. Le code a été envoyé par email.' });
        } catch (error) {
            if (connection) await connection.rollback();
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'Un utilisateur avec cet email existe déjà.' });
            }
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la création du professeur." });
        } finally {
            if (connection) connection.release();
        }
    },

    // Mettre à jour un professeur
    updateTeacher: async(req, res) => {
        const { id } = req.params;
        const {
            first_name,
            last_name,
            email,
            phone,
            subject_ids, // tableau d'ids
            qualification,
            address,
            city
        } = req.body;

        try {
            await pool.query(
                `UPDATE teachers SET 
                    first_name = ?, last_name = ?, email = ?, phone = ?,
                    qualification = ?, address = ?, city = ? 
                 WHERE id = ?`, [
                    first_name, last_name, email, phone, qualification,
                    address, city, id
                ]
            );

            // Mettre à jour les matières dans teacher_subjects
            await pool.query('DELETE FROM teacher_subjects WHERE teacher_id = ?', [id]);
            if (Array.isArray(subject_ids)) {
                for (const sid of subject_ids) {
                    await pool.query('INSERT INTO teacher_subjects (teacher_id, subject_id) VALUES (?, ?)', [id, sid]);
                }
            }

            // Optionnel : Mettre aussi à jour l'email dans la table users si nécessaire
            const [teacher] = await pool.query('SELECT user_id FROM teachers WHERE id = ?', [id]);
            if (teacher.length > 0) {
                await pool.query('UPDATE users SET email = ? WHERE id = ?', [email, teacher[0].user_id]);
            }

            res.json({ message: 'Professeur mis à jour avec succès' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la mise à jour du professeur." });
        }
    },

    // Supprimer un professeur
    deleteTeacher: async(req, res) => {
        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            const [teacher] = await connection.query('SELECT user_id FROM teachers WHERE id = ?', [req.params.id]);

            if (teacher.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }

            await connection.query('DELETE FROM teachers WHERE id = ?', [req.params.id]);
            await connection.query('DELETE FROM users WHERE id = ?', [teacher[0].user_id]);

            await connection.commit();
            res.json({ message: 'Professeur supprimé avec succès' });
        } catch (error) {
            if (connection) await connection.rollback();
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la suppression du professeur." });
        } finally {
            if (connection) connection.release();
        }
    },

    // Obtenir les cours d'un professeur
    getTeacherCourses: async(req, res) => {
        try {
            console.log(`[teacherController] Récupération des cours pour l'enseignant ID: ${req.params.id}`);
            const [courses] = await pool.query(`
                SELECT 
                    s.id, s.day_of_week, s.start_time, s.end_time,
                    sub.name as subject_name, 
                    cl.name as class_name,
                    r.name as room_name
                FROM schedules s
                JOIN subjects sub ON s.subject_id = sub.id
                JOIN classes cl ON s.class_id = cl.id
                JOIN rooms r ON s.room_id = r.id
                WHERE s.teacher_id = ?
            `, [req.params.id]);
            console.log(`[teacherController] Cours trouvés dans la BDD:`, courses);
            res.json(courses);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir l'emploi du temps d'un professeur
    getTeacherSchedule: async(req, res) => {
        try {
            const [schedule] = await pool.query(`
                    SELECT 
                        s.id, s.day_of_week, s.start_time, s.end_time,
                        sub.name as subject_name, 
                        cl.name as class_name,
                        r.name as room_name
                    FROM schedules s
                    JOIN subjects sub ON s.subject_id = sub.id
                    JOIN classes cl ON s.class_id = cl.id
                    JOIN rooms r ON s.room_id = r.id
                    WHERE s.teacher_id = ?
                    ORDER BY s.day_of_week, s.start_time
                `, [req.params.id]);
            res.json(schedule);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les classes du professeur connecté (via l'emploi du temps)
    getMyClasses: async(req, res) => {
        try {
            // Trouver l'id du professeur à partir de l'user_id
            const [teacherRows] = await pool.query('SELECT id FROM teachers WHERE user_id = ?', [req.user.id]);
            if (teacherRows.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }
            const teacherId = teacherRows[0].id;
            // Récupérer les classes via l'emploi du temps (schedules)
            const [classes] = await pool.query(`
                SELECT DISTINCT c.id, c.name
                FROM schedules s
                JOIN classes c ON s.class_id = c.id
                WHERE s.teacher_id = ?
            `, [teacherId]);
            res.json(classes);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Ajouter une note à un élève pour une classe (avec matière)
    addGrade: async(req, res) => {
        const { student_id, class_id, subject_id, grade, semester, academic_year, coefficient, trimester_id, sub_subject_id } = req.body;
        console.log('[addGrade] Requête reçue avec :', { student_id, class_id, subject_id, grade, semester, academic_year, coefficient, trimester_id, sub_subject_id });
        if (!student_id || !class_id || !subject_id || grade === undefined || !trimester_id) {
            console.warn('[addGrade] Paramètres manquants');
            return res.status(400).json({ message: 'student_id, class_id, subject_id, grade et trimester_id sont requis.' });
        }
        try {
            // Récupérer l'ID de l'utilisateur connecté
            const userId = req.user ? req.user.id : null;
            console.log('[addGrade] Utilisateur connecté:', userId);

            // Vérifier si le trimestre est ouvert et récupérer son nom
            const [
                [trimester]
            ] = await pool.query('SELECT is_open, name FROM trimesters WHERE id = ?', [trimester_id]);
            if (!trimester || !trimester.is_open) {
                return res.status(403).json({ message: 'Le trimestre est fermé, impossible d\'ajouter une note.' });
            }
            // Utiliser l'année scolaire courante si academic_year n'est pas fourni
            const currentSchoolYear = academic_year || require('../config/schoolYear').getCurrentSchoolYear();
            const semesterValue = semester || trimester.name;
            const result = await pool.query(
                'INSERT INTO grades (student_id, class_id, subject_id, grade, semester, academic_year, coefficient, created_at, school_year, trimester_id, created_by, sub_subject_id) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?, ?)', [student_id, class_id, subject_id, grade, semesterValue, currentSchoolYear, coefficient !== undefined ? coefficient : 1, currentSchoolYear, trimester_id, userId, sub_subject_id || null]
            );
            console.log('[addGrade] Note ajoutée avec succès pour élève', student_id, 'dans la classe', class_id, 'matière', subject_id, 'année', currentSchoolYear, 'par utilisateur', userId);
            res.status(201).json({ message: 'Note ajoutée avec succès.' });
        } catch (error) {
            console.error('[addGrade] Erreur SQL :', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Ajouter une note de conduite (automatiquement publiée)
    addConductGrade: async(req, res) => {
        const { student_id, class_id, subject_id, grade, semester, academic_year, coefficient, trimester_id } = req.body;
        console.log('[addConductGrade] Requête reçue avec :', { student_id, class_id, subject_id, grade, semester, academic_year, coefficient, trimester_id });
        if (!student_id || !class_id || !subject_id || grade === undefined || !trimester_id) {
            console.warn('[addConductGrade] Paramètres manquants');
            return res.status(400).json({ message: 'student_id, class_id, subject_id, grade et trimester_id sont requis.' });
        }
        try {
            // Récupérer l'ID de l'utilisateur connecté
            const userId = req.user ? req.user.id : null;
            console.log('[addConductGrade] Utilisateur connecté:', userId);

            // Vérifier si le trimestre est ouvert et récupérer son nom
            const [trimesterResult] = await pool.query('SELECT name FROM trimesters WHERE id = ?', [trimester_id]);
            if (trimesterResult.length === 0) {
                return res.status(400).json({ message: 'Trimestre non trouvé.' });
            }

            // Vérifier si l'année scolaire est fermée
            const currentSchoolYear = academic_year || require('../config/schoolYear').getCurrentSchoolYear();
            const [schoolYearStatus] = await pool.query(
                'SELECT is_active FROM school_years WHERE name = ? LIMIT 1', [currentSchoolYear]
            );

            if (schoolYearStatus.length > 0 && !schoolYearStatus[0].is_active) {
                return res.status(403).json({
                    message: `Impossible d'ajouter des notes : l'année scolaire ${currentSchoolYear} est fermée.`
                });
            }

            const semesterValue = semester || trimesterResult[0].name;
            const result = await pool.query(
                'INSERT INTO grades (student_id, class_id, subject_id, grade, semester, academic_year, coefficient, created_at, school_year, trimester_id, is_published, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, 1, ?)', [student_id, class_id, subject_id, grade, semesterValue, currentSchoolYear, coefficient !== undefined ? coefficient : 1, currentSchoolYear, trimester_id, userId]
            );
            console.log('[addConductGrade] Note de conduite ajoutée et publiée avec succès pour élève', student_id, 'dans la classe', class_id, 'matière', subject_id, 'année', currentSchoolYear, 'par utilisateur', userId);
            res.status(201).json({ message: 'Note de conduite ajoutée et publiée avec succès.' });
        } catch (error) {
            console.error('[addConductGrade] Erreur SQL :', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Modifier une note
    updateGrade: async(req, res) => {
        const { grade, semester, academic_year, coefficient, subject_id } = req.body;
        if (!subject_id) {
            return res.status(400).json({ message: 'subject_id requis.' });
        }
        try {
            // Utiliser l'année scolaire fournie ou récupérer celle de la note existante
            let targetSchoolYear = academic_year;

            if (!targetSchoolYear) {
                // Récupérer l'année scolaire de la note existante
                const [existingGrade] = await pool.query(
                    'SELECT academic_year FROM grades WHERE id = ?', [req.params.id]
                );

                if (existingGrade.length === 0) {
                    return res.status(404).json({ message: 'Note non trouvée.' });
                }

                targetSchoolYear = existingGrade[0].academic_year;
            }

            // Vérifier si l'année scolaire est fermée
            const [schoolYearStatus] = await pool.query(
                'SELECT is_active FROM school_years WHERE name = ? LIMIT 1', [targetSchoolYear]
            );

            // Si l'année n'existe pas dans la base ou si elle est active, permettre la modification
            if (schoolYearStatus.length > 0 && !schoolYearStatus[0].is_active) {
                return res.status(403).json({
                    message: `Impossible de modifier les notes : l'année scolaire ${targetSchoolYear} est fermée.`
                });
            }

            await pool.query(
                'UPDATE grades SET grade = ?, semester = ?, academic_year = ?, coefficient = ?, subject_id = ? WHERE id = ?', [grade, semester || null, targetSchoolYear, coefficient !== undefined ? coefficient : 1, subject_id, req.params.id]
            );
            res.json({ message: 'Note modifiée avec succès.' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer une note
    deleteGrade: async(req, res) => {
        try {
            // Récupérer l'année scolaire de la note avant de la supprimer
            const [gradeInfo] = await pool.query(
                'SELECT academic_year FROM grades WHERE id = ?', [req.params.id]
            );

            if (gradeInfo.length === 0) {
                return res.status(404).json({ message: 'Note non trouvée.' });
            }

            const academicYear = gradeInfo[0].academic_year;

            // Vérifier si l'année scolaire est fermée
            const [schoolYearStatus] = await pool.query(
                'SELECT is_active FROM school_years WHERE name = ? LIMIT 1', [academicYear]
            );

            // Si l'année n'existe pas dans la base ou si elle est active, permettre la suppression
            if (schoolYearStatus.length > 0 && !schoolYearStatus[0].is_active) {
                return res.status(403).json({
                    message: `Impossible de supprimer les notes : l'année scolaire ${academicYear} est fermée.`
                });
            }

            await pool.query('DELETE FROM grades WHERE id = ?', [req.params.id]);
            res.json({ message: 'Note supprimée avec succès.' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les matières d'un professeur
    getMySubjects: async(req, res) => {
        const teacherId = req.params.id;
        const schoolYear = req.query.school_year;
        console.log("API /api/teachers/:id/subjects appelée pour teacherId =", teacherId, "année =", schoolYear);
        try {
            let subjects;
            if (schoolYear) {
                // Matières enseignées cette année (via schedules)
                [subjects] = await pool.query(
                    `SELECT DISTINCT s.id, s.name
                     FROM schedules sch
                     JOIN subjects s ON sch.subject_id = s.id
                     WHERE sch.teacher_id = ? AND sch.school_year = ?`, [teacherId, schoolYear]
                );
            } else {
                // Toutes matières
                [subjects] = await pool.query(
                    `SELECT DISTINCT s.id, s.name
                     FROM teacher_subjects ts
                     JOIN subjects s ON ts.subject_id = s.id
                     WHERE ts.teacher_id = ?`, [teacherId]
                );
            }
            console.log("Matières trouvées pour teacherId", teacherId, "année", schoolYear, ":", subjects);
            res.json(subjects);
        } catch (error) {
            console.error("Erreur SQL getMySubjects :", error);
            res.status(500).json({ message: error.message });
        }
    },

    // Ajouter l'endpoint pour récupérer le professeur connecté
    getMe: async(req, res) => {
        try {
            const [rows] = await pool.query(`
                SELECT t.*, u.role AS user_role
                FROM teachers t
                JOIN users u ON t.user_id = u.id
                WHERE t.user_id = ?
            `, [req.user.id]);
            if (rows.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }
            const teacher = rows[0];
            const schoolYear = req.query.school_year;

            console.log(`[getMe] Récupération des données pour le professeur ${teacher.id} (${teacher.first_name} ${teacher.last_name}) pour l'année scolaire: ${schoolYear}`);

            if (schoolYear) {
                // Matières enseignées cette année (via schedules uniquement)
                const [subjects] = await pool.query(`
                    SELECT DISTINCT s.id, s.name
                    FROM schedules sch
                    JOIN subjects s ON sch.subject_id = s.id
                    WHERE sch.teacher_id = ? AND sch.school_year = ?
                    ORDER BY s.name
                `, [teacher.id, schoolYear]);
                teacher.subjects = subjects;

                // Classes enseignées cette année (via schedules uniquement)
                const [classes] = await pool.query(`
                    SELECT DISTINCT c.id, c.name
                    FROM schedules sch
                    JOIN classes c ON sch.class_id = c.id
                    WHERE sch.teacher_id = ? AND sch.school_year = ?
                    ORDER BY c.name
                `, [teacher.id, schoolYear]);
                teacher.classes = classes;

                console.log(`[getMe] Pour l'année ${schoolYear}: ${subjects.length} matières, ${classes.length} classes`);
                console.log(`[getMe] Matières:`, subjects.map(s => s.name));
                console.log(`[getMe] Classes:`, classes.map(c => c.name));
            } else {
                // Si aucune année scolaire spécifiée, retourner toutes les matières et classes (pour compatibilité)
                const [subjects] = await pool.query(`
                    SELECT DISTINCT s.id, s.name
                    FROM schedules sch
                    JOIN subjects s ON sch.subject_id = s.id
                    WHERE sch.teacher_id = ?
                    ORDER BY s.name
                `, [teacher.id]);
                teacher.subjects = subjects;

                const [classes] = await pool.query(`
                    SELECT DISTINCT c.id, c.name
                    FROM schedules sch
                    JOIN classes c ON sch.class_id = c.id
                    WHERE sch.teacher_id = ?
                    ORDER BY c.name
                `, [teacher.id]);
                teacher.classes = classes;

                console.log(`[getMe] Toutes années confondues: ${subjects.length} matières, ${classes.length} classes`);
            }
            res.json(teacher);
        } catch (error) {
            console.error('[getMe] Erreur:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Retourner les classes où le prof enseigne une matière donnée (basé sur l'emploi du temps)
    getClassesForSubject: async(req, res) => {
        const teacherId = req.params.id;
        const subjectId = req.params.subjectId;
        const schoolYear = req.query.school_year;

        console.log(`[getClassesForSubject] API appelée avec teacherId = ${teacherId}, subjectId = ${subjectId}, schoolYear = ${schoolYear}`);

        try {
            let query = `
                SELECT DISTINCT c.id, c.name, s.school_year
                FROM schedules s
                JOIN classes c ON s.class_id = c.id
                WHERE s.teacher_id = ? AND s.subject_id = ?`;
            const params = [teacherId, subjectId];

            if (schoolYear) {
                query += ' AND s.school_year = ?';
                params.push(schoolYear);
            }

            query += ' ORDER BY c.name';

            console.log(`[getClassesForSubject] Requête SQL:`, query);
            console.log(`[getClassesForSubject] Paramètres:`, params);

            const [classes] = await pool.query(query, params);

            // Éliminer les doublons basés sur l'ID de la classe
            const uniqueClasses = classes.reduce((acc, classe) => {
                if (!acc.has(classe.id)) {
                    acc.set(classe.id, classe);
                }
                return acc;
            }, new Map());

            const finalClasses = Array.from(uniqueClasses.values()).map(c => ({
                id: c.id,
                name: c.name
            }));

            console.log(`[getClassesForSubject] Classes trouvées (avant déduplication):`, classes);
            console.log(`[getClassesForSubject] Classes uniques (après déduplication):`, finalClasses);
            res.json(finalClasses);
        } catch (error) {
            console.error('[getClassesForSubject] Erreur:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Publier les notes d'une classe/matière/trimestre
    publishGrades: async(req, res) => {
        const { class_id, subject_id, semester, school_year } = req.body;

        if (!class_id || !subject_id || !semester) {
            return res.status(400).json({ message: 'class_id, subject_id et semester sont requis.' });
        }

        try {
            // Vérifier que le professeur enseigne bien cette matière dans cette classe
            const [teacherRows] = await pool.query('SELECT id FROM teachers WHERE user_id = ?', [req.user.id]);
            if (teacherRows.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }
            const teacherId = teacherRows[0].id;

            // Vérifier que le professeur enseigne cette matière dans cette classe
            const [scheduleCheck] = await pool.query(`
                SELECT COUNT(*) as count 
                FROM schedules 
                WHERE teacher_id = ? AND class_id = ? AND subject_id = ?
            `, [teacherId, class_id, subject_id]);

            if (scheduleCheck[0].count === 0) {
                return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à publier les notes pour cette classe/matière.' });
            }

            // Utiliser l'année scolaire courante si school_year n'est pas fourni
            const currentSchoolYear = school_year || require('../config/schoolYear').getCurrentSchoolYear();

            // Publier les notes
            const [result] = await pool.query(
                `UPDATE grades SET is_published = 1 
                 WHERE class_id = ? AND subject_id = ? AND semester = ? AND academic_year = ? AND is_published = 0`, [class_id, subject_id, semester, currentSchoolYear]
            );

            res.json({
                message: `${result.affectedRows} note(s) publiée(s) avec succès.`,
                affectedRows: result.affectedRows
            });
        } catch (error) {
            console.error('Erreur lors de la publication des notes:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir le détail des cours d'un professeur (classes, matières, horaires)
    getTeachingSchedule: async(req, res) => {
        try {
            const teacherId = req.params.id;
            const schoolYear = req.query.school_year;

            console.log(`[getTeachingSchedule] Récupération de l'emploi du temps pour le professeur ${teacherId}, année scolaire: ${schoolYear}`);

            // Requête améliorée pour éliminer les doublons et filtrer correctement
            let query = `
                SELECT DISTINCT
                    c.name as class_name,
                    sub.name as subject_name,
                    s.day_of_week,
                    s.start_time,
                    s.end_time,
                    s.school_year,
                    s.id as schedule_id,
                    r.name as room_name
                FROM schedules s
                JOIN classes c ON s.class_id = c.id
                JOIN subjects sub ON s.subject_id = sub.id
                LEFT JOIN rooms r ON s.room_id = r.id
                WHERE s.teacher_id = ?`;
            const params = [teacherId];

            if (schoolYear) {
                query += ' AND s.school_year = ?';
                params.push(schoolYear);
            }

            query += ' ORDER BY s.day_of_week, s.start_time, s.id';

            console.log(`[getTeachingSchedule] Requête SQL:`, query);
            console.log(`[getTeachingSchedule] Paramètres:`, params);

            const [courses] = await pool.query(query, params);

            // Éliminer les doublons basés sur la combinaison classe-matière-jour-heure
            const uniqueCourses = courses.reduce((acc, course) => {
                const key = `${course.class_name}-${course.subject_name}-${course.day_of_week}-${course.start_time}-${course.end_time}`;
                if (!acc.has(key)) {
                    acc.set(key, course);
                }
                return acc;
            }, new Map());

            const finalCourses = Array.from(uniqueCourses.values());

            console.log(`[getTeachingSchedule] Nombre de cours trouvés (avant déduplication): ${courses.length}`);
            console.log(`[getTeachingSchedule] Nombre de cours uniques (après déduplication): ${finalCourses.length}`);
            console.log(`[getTeachingSchedule] Cours uniques:`, finalCourses.map(c => `${c.class_name} - ${c.subject_name} (${c.school_year}) - ${c.day_of_week} ${c.start_time}-${c.end_time}`));

            res.json(finalCourses);
        } catch (error) {
            console.error('[getTeachingSchedule] Erreur:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Récupérer les matières enseignées par un professeur
    getSubjectsForTeacher: async(req, res) => {
        try {
            const teacherId = req.params.id;
            const schoolYear = req.query.school_year;

            console.log(`[getSubjectsForTeacher] Récupération des matières pour le professeur ${teacherId}, année scolaire: ${schoolYear}`);

            let query = `
                SELECT DISTINCT s.id, s.name, s.created_at, sch.school_year
                FROM schedules sch
                JOIN subjects s ON sch.subject_id = s.id
                WHERE sch.teacher_id = ?`;
            const params = [teacherId];

            if (schoolYear) {
                query += ' AND sch.school_year = ?';
                params.push(schoolYear);
            }

            query += ' ORDER BY s.name';

            console.log(`[getSubjectsForTeacher] Requête SQL:`, query);
            console.log(`[getSubjectsForTeacher] Paramètres:`, params);

            const [subjects] = await pool.query(query, params);

            // Éliminer les doublons basés sur l'ID de la matière
            const uniqueSubjects = subjects.reduce((acc, subject) => {
                if (!acc.has(subject.id)) {
                    acc.set(subject.id, subject);
                }
                return acc;
            }, new Map());

            const finalSubjects = Array.from(uniqueSubjects.values()).map(s => ({
                id: s.id,
                name: s.name,
                created_at: s.created_at
            }));

            console.log(`[getSubjectsForTeacher] Matières trouvées (avant déduplication): ${subjects.length}`);
            console.log(`[getSubjectsForTeacher] Matières uniques (après déduplication): ${finalSubjects.length}`);
            console.log(`[getSubjectsForTeacher] Matières:`, finalSubjects.map(s => s.name));
            res.json(finalSubjects);
        } catch (err) {
            console.error('[getSubjectsForTeacher] Erreur:', err);
            res.status(500).json({ message: 'Erreur serveur lors de la récupération des matières.' });
        }
    },

    // Basculer le statut d'un professeur (activer/désactiver)
    toggleTeacherStatus: async(req, res) => {
        try {
            const { id } = req.params;

            // Récupérer le statut actuel
            const [teacher] = await pool.query('SELECT status FROM teachers WHERE id = ?', [id]);

            if (teacher.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }

            const newStatus = teacher[0].status === 'active' ? 'inactive' : 'active';

            // Mettre à jour le statut
            await pool.query('UPDATE teachers SET status = ? WHERE id = ?', [newStatus, id]);

            res.json({
                message: `Professeur ${newStatus === 'active' ? 'activé' : 'désactivé'} avec succès`,
                status: newStatus
            });
        } catch (error) {
            console.error('Erreur lors du changement de statut:', error);
            res.status(500).json({ message: "Erreur lors du changement de statut du professeur." });
        }
    },

    // Obtenir les détails complets d'un professeur avec son historique
    getTeacherDetails: async(req, res) => {
        try {
            const { id } = req.params;

            // Informations de base du professeur
            const [teacherArr] = await pool.query(`
                SELECT 
                    t.id, t.first_name, t.last_name, t.email, t.phone, 
                    t.qualification, t.address, t.city, t.status, t.hire_date,
                    t.code, t.user_id
                FROM teachers t
                WHERE t.id = ?
            `, [id]);

            if (teacherArr.length === 0) {
                return res.status(404).json({ message: 'Professeur non trouvé' });
            }

            const teacher = teacherArr[0];

            // Matières enseignées
            const [subjects] = await pool.query(`
                SELECT s.id, s.name
                FROM teacher_subjects ts
                JOIN subjects s ON ts.subject_id = s.id
                WHERE ts.teacher_id = ?
                ORDER BY s.name
            `, [id]);
            teacher.subjects = subjects;

            // Historique des classes enseignées (toutes les années)
            const [classesHistory] = await pool.query(`
                SELECT DISTINCT 
                    c.id, c.name, l.name as level_name,
                    sch.school_year,
                    COUNT(DISTINCT sch.id) as course_count
                FROM schedules sch
                JOIN classes c ON sch.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE sch.teacher_id = ?
                GROUP BY c.id, c.name, l.name, sch.school_year
                ORDER BY sch.school_year DESC, c.name
            `, [id]);
            teacher.classesHistory = classesHistory;

            // Classes actuelles (année scolaire courante)
            const currentSchoolYear = require('../config/schoolYear').getCurrentSchoolYear();
            const [currentClasses] = await pool.query(`
                SELECT DISTINCT 
                    c.id, c.name, l.name as level_name,
                    s.name as subject_name,
                    sch.day_of_week,
                    sch.start_time,
                    sch.end_time
                FROM schedules sch
                JOIN classes c ON sch.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                JOIN subjects s ON sch.subject_id = s.id
                WHERE sch.teacher_id = ? AND sch.school_year = ?
                ORDER BY c.name, s.name
            `, [id, currentSchoolYear]);
            teacher.currentClasses = currentClasses;

            // Statistiques
            const [stats] = await pool.query(`
                SELECT 
                    COUNT(DISTINCT sch.class_id) as total_classes,
                    COUNT(DISTINCT sch.subject_id) as total_subjects,
                    COUNT(DISTINCT sch.school_year) as total_years
                FROM schedules sch
                WHERE sch.teacher_id = ?
            `, [id]);
            teacher.stats = stats[0];

            res.json(teacher);
        } catch (error) {
            console.error('Erreur lors de la récupération des détails:', error);
            res.status(500).json({ message: "Erreur lors de la récupération des détails du professeur." });
        }
    },
};


module.exports = teacherController;