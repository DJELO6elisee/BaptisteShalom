const pool = require('../config/database');

const absenceController = {
    // Obtenir toutes les absences avec tous les détails, avec filtres optionnels
    getAllAbsences: async(req, res) => {
        try {
            const { class_id, subject_id, student_id, school_year, semester } = req.query;

            let query = `
                SELECT 
                    a.id, a.date, a.reason, a.status, a.duration_hours, a.semester,
                    a.student_id as student_id, s.first_name as student_first_name, s.last_name as student_last_name,
                    c.id as class_id, c.name as class_name,
                    sub.id as subject_id, sub.name as subject_name,
                    t.id as teacher_id, t.first_name as teacher_first_name, t.last_name as teacher_last_name
                FROM absences a
                JOIN students s ON a.student_id = s.id
                JOIN classes c ON a.class_id = c.id
                JOIN subjects sub ON a.subject_id = sub.id
                JOIN teachers t ON a.teacher_id = t.id
            `;
            const params = [];
            const whereClauses = [];

            if (class_id) {
                whereClauses.push('a.class_id = ?');
                params.push(class_id);
            }
            if (subject_id) {
                whereClauses.push('a.subject_id = ?');
                params.push(subject_id);
            }
            if (student_id) {
                whereClauses.push('a.student_id = ?');
                params.push(student_id);
            }
            if (school_year) {
                whereClauses.push('a.school_year = ?');
                params.push(school_year);
            }
            if (semester) {
                whereClauses.push('a.semester = ?');
                params.push(semester);
            }

            if (whereClauses.length > 0) {
                query += ' WHERE ' + whereClauses.join(' AND ');
            }

            query += ' ORDER BY a.date DESC';

            console.log('[getAllAbsences] requête SQL:', query, 'params:', params);

            const [absences] = await pool.query(query, params);
            res.json(absences);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les absences d'un étudiant spécifique
    getStudentAbsences: async(req, res) => {
        try {
            const { studentId } = req.params;
            const [absences] = await pool.query(`
                SELECT 
                    a.*, 
                    c.name as class_name, 
                    sub.name as subject_name,
                    t.first_name as teacher_first_name, t.last_name as teacher_last_name
                FROM absences a
                JOIN classes c ON a.class_id = c.id
                JOIN subjects sub ON a.subject_id = sub.id
                JOIN teachers t ON a.teacher_id = t.id
                WHERE a.student_id = ?
                ORDER BY a.date DESC
            `, [studentId]);
            res.json(absences);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les absences pour un cours (classe+matière) à une date donnée
    getAbsencesByContext: async(req, res) => {
        const { classId, subjectId, date } = req.params;
        try {
            const [absences] = await pool.query(`
                SELECT * FROM absences 
                WHERE class_id = ? AND subject_id = ? AND date = ?
            `, [classId, subjectId, date]);
            res.json(absences);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Créer une absence (toujours un nouvel enregistrement)
    createAbsence: async(req, res) => {
        const { student_id, class_id, subject_id, teacher_id, date, reason, status, duration_hours, school_year, semester, trimester_id } = req.body;
        if (!student_id || !class_id || !subject_id || !teacher_id || !date || !trimester_id) {
            return res.status(400).json({ message: 'Les champs student_id, class_id, subject_id, teacher_id, date et trimester_id sont requis.' });
        }

        try {
            console.log('[DEBUG] trimester_id reçu:', trimester_id);
            // Vérifier si le trimestre est ouvert et récupérer son nom
            const [
                [trimester]
            ] = await pool.query('SELECT is_open, name FROM trimesters WHERE id = ?', [trimester_id]);
            console.log('[DEBUG] Résultat SELECT trimester:', trimester);
            if (!trimester || !Number(trimester.is_open)) {
                return res.status(403).json({ message: 'Le trimestre est fermé, impossible d\'ajouter une absence.' });
            }
            const currentSchoolYear = school_year || require('../config/schoolYear').getCurrentSchoolYear();
            const semesterValue = semester || trimester.name;
            // Créer une nouvelle absence
            const [result] = await pool.query(
                'INSERT INTO absences (student_id, class_id, subject_id, teacher_id, date, reason, status, duration_hours, school_year, semester, trimester_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [student_id, class_id, subject_id, teacher_id, date, reason, status, duration_hours || 1, currentSchoolYear, semesterValue, trimester_id]
            );
            // Récupérer les infos de l'élève, de la matière et du professeur
            const [
                [student]
            ] = await pool.query('SELECT s.first_name, s.last_name, s.user_id FROM students s WHERE s.id = ?', [student_id]);
            const [
                [subject]
            ] = await pool.query('SELECT name FROM subjects WHERE id = ?', [subject_id]);
            const [
                [teacher]
            ] = await pool.query('SELECT first_name, last_name FROM teachers WHERE id = ?', [teacher_id]);
            // Créer la notification pour le parent (et non pour l'élève)
            // On suppose que le champ parent_email existe dans la table students
            const [
                [studentInfo]
            ] = await pool.query('SELECT s.first_name, s.last_name, s.user_id, s.parent_email FROM students s WHERE s.id = ?', [student_id]);
            // Récupérer le user_id du parent via son email
            let parentUserId = null;
            if (studentInfo && studentInfo.parent_email) {
                const [
                    [parentUser]
                ] = await pool.query('SELECT id FROM users WHERE email = ?', [studentInfo.parent_email]);
                if (parentUser) parentUserId = parentUser.id;
            }
            if (parentUserId) {
                const justification = status === 'excused' ? 'justifiée' : 'non justifiée';
                const notifTitle = `Absence de ${studentInfo.first_name} ${studentInfo.last_name}`;
                const notifMessage = `Votre enfant ${studentInfo.first_name} ${studentInfo.last_name} a été noté absent le ${date} pour le cours de ${subject ? subject.name : ''} dispensé par ${teacher ? teacher.first_name + ' ' + teacher.last_name : ''}. Absence ${justification}.`;
                const [notifResult] = await pool.query(
                    'INSERT INTO notifications (title, message, type, student_id, subject_id, event_date) VALUES (?, ?, ?, ?, ?, NOW())', [notifTitle, notifMessage, 'private', student_id, subject_id]
                );
                const notificationId = notifResult.insertId;
                await pool.query(
                    'INSERT INTO user_notifications (user_id, notification_id) VALUES (?, ?)', [parentUserId, notificationId]
                );
            }
            res.status(201).json({ id: result.insertId, message: 'Absence enregistrée avec succès.' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Marquer un élève comme présent (supprime l'enregistrement d'absence)
    setStudentPresent: async(req, res) => {
        const { student_id, class_id, subject_id, teacher_id, date } = req.body;
        if (!student_id || !class_id || !subject_id || !teacher_id || !date) {
            return res.status(400).json({ message: 'Les champs student_id, class_id, subject_id, teacher_id et date sont requis.' });
        }

        try {
            await pool.query(
                'DELETE FROM absences WHERE student_id = ? AND class_id = ? AND subject_id = ? AND teacher_id = ? AND date = ?', [student_id, class_id, subject_id, teacher_id, date]
            );
            res.json({ message: 'Élève marqué comme présent (absence annulée).' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour une absence (pour justifier/déjustifier)
    updateAbsence: async(req, res) => {
        try {
            const { id } = req.params;
            const { status, reason } = req.body;

            if (!status || !reason) {
                return res.status(400).json({ message: 'Les champs status et reason sont requis.' });
            }

            await pool.query(
                'UPDATE absences SET status = ?, reason = ? WHERE id = ?', [status, reason, id]
            );

            res.json({ message: 'Absence mise à jour avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer une absence par son ID (pour la gestion administrative)
    deleteAbsenceById: async(req, res) => {
        try {
            await pool.query('DELETE FROM absences WHERE id = ?', [req.params.id]);
            res.json({ message: 'Absence supprimée avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les statistiques des absences
    getAbsenceStats: async(req, res) => {
        try {
            const [stats] = await pool.query(`
                SELECT 
                    COUNT(*) as total_absences,
                    COUNT(CASE WHEN justified = 1 THEN 1 END) as justified_absences,
                    COUNT(CASE WHEN justified = 0 THEN 1 END) as unjustified_absences,
                    COUNT(DISTINCT student_id) as total_students_absent
                FROM absences
                WHERE date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
            `);
            res.json(stats[0]);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les absences d'un étudiant par trimestre pour le bulletin
    getStudentAbsencesByTrimester: async(req, res) => {
        try {
            const { studentId, trimesterId } = req.params;

            console.log(`[ABSENCE API] Récupération des absences pour étudiant ID: ${studentId}, trimestre ID: ${trimesterId}`);

            // Vérifier que les paramètres sont valides
            if (!studentId || !trimesterId) {
                console.error('[ABSENCE API] Paramètres manquants:', { studentId, trimesterId });
                return res.status(400).json({
                    message: 'studentId et trimesterId sont requis',
                    received: { studentId, trimesterId }
                });
            }

            // Récupérer les informations du trimestre pour le log
            const [trimesterInfo] = await pool.query('SELECT name FROM trimesters WHERE id = ?', [trimesterId]);
            const trimesterName = trimesterInfo[0] ? trimesterInfo[0].name || 'Inconnu' : 'Inconnu';

            console.log(`[ABSENCE API] Trimestre: ${trimesterName} (ID: ${trimesterId})`);

            // Récupérer les absences avec fallback sur semester si trimester_id est NULL
            const [absences] = await pool.query(`
                SELECT 
                    SUM(CASE WHEN status = 'excused' THEN duration_hours ELSE 0 END) as justifiees,
                    SUM(CASE WHEN status = 'unexcused' THEN duration_hours ELSE 0 END) as nonJustifiees,
                    COUNT(*) as total_absences
                FROM absences 
                WHERE student_id = ? AND (trimester_id = ? OR (trimester_id IS NULL AND semester = ?))
            `, [studentId, trimesterId, trimesterName]);

            const result = {
                justifiees: absences[0] ? absences[0].justifiees || 0 : 0,
                nonJustifiees: absences[0] ? absences[0].nonJustifiees || 0 : 0,
                total_absences: absences[0] ? absences[0].total_absences || 0 : 0,
                trimester_name: trimesterName,
                student_id: studentId,
                trimester_id: trimesterId
            };

            console.log(`[ABSENCE API] Résultat pour étudiant ${studentId}:`, {
                justifiees: result.justifiees,
                nonJustifiees: result.nonJustifiees,
                total_absences: result.total_absences,
                trimester: trimesterName
            });

            res.json(result);
        } catch (error) {
            console.error('[ABSENCE API] Erreur lors de la récupération des absences:', error);
            res.status(500).json({
                message: error.message,
                error: error.stack,
                params: req.params
            });
        }
    }
};

module.exports = absenceController;