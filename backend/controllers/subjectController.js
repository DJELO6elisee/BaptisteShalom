const pool = require('../config/database');

const subjectController = {
    // Obtenir toutes les matières
    getAllSubjects: async(req, res) => {
        try {
            const [subjects] = await pool.query(`
                SELECT id, name, type, created_at
                FROM subjects
                ORDER BY name
            `);
            res.json(subjects);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir une matière par ID
    getSubjectById: async(req, res) => {
        try {
            const [subject] = await pool.query(`
                SELECT id, name, type, created_at
                FROM subjects
                WHERE id = ?
            `, [req.params.id]);

            if (subject.length === 0) {
                return res.status(404).json({ message: 'Matière non trouvée' });
            }

            res.json(subject[0]);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Créer une nouvelle matière
    createSubject: async(req, res) => {
        const { name, type } = req.body;
        try {
            const [result] = await pool.query(
                'INSERT INTO subjects (name, type, created_at) VALUES (?, ?, NOW())', [name, type || 'AUTRES']
            );
            res.status(201).json({ id: result.insertId, message: 'Matière créée avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour une matière
    updateSubject: async(req, res) => {
        const { name, type } = req.body;
        try {
            await pool.query(
                'UPDATE subjects SET name = ?, type = ? WHERE id = ?', [name, type || 'AUTRES', req.params.id]
            );
            res.json({ message: 'Matière mise à jour avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer une matière
    deleteSubject: async(req, res) => {
        try {
            // Vérifier si la matière est utilisée dans des emplois du temps
            const [schedules] = await pool.query('SELECT COUNT(*) as count FROM schedules WHERE subject_id = ?', [req.params.id]);

            if (schedules[0].count > 0) {
                return res.status(400).json({ message: 'Impossible de supprimer la matière car elle est utilisée dans un emploi du temps' });
            }

            await pool.query('DELETE FROM subjects WHERE id = ?', [req.params.id]);
            res.json({ message: 'Matière supprimée avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les matières par département
    getSubjectsByDepartment: async(req, res) => {
        try {
            const [subjects] = await pool.query(`
                SELECT s.id, s.name,
                (SELECT COUNT(DISTINCT ts.teacher_id) FROM teacher_subjects ts WHERE ts.subject_id = s.id) as total_teachers
                FROM subjects s
                /* WHERE s.department = ? */
                GROUP BY s.id
                ORDER BY s.name
            `, [req.params.department]);
            res.json(subjects);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les statistiques des matières
    getSubjectStats: async(req, res) => {
        try {
            const [stats] = await pool.query(`
                SELECT 
                    COUNT(*) as total_subjects
                FROM subjects
            `);
            res.json(stats[0]);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    getTeachersForSubject: async(req, res) => {
        const subjectId = req.params.subjectId;
        try {
            const [teachers] = await pool.query(
                `SELECT t.id, t.first_name, t.last_name
                 FROM teacher_subjects ts
                 JOIN teachers t ON ts.teacher_id = t.id
                 WHERE ts.subject_id = ?`, [subjectId]
            );
            res.json(teachers);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = subjectController;