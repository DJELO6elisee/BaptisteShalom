const pool = require('../config/database');

const frenchSubSubjectController = {
    // Obtenir toutes les sous-matières de français
    getAllFrenchSubSubjects: async(req, res) => {
        try {
            const [subSubjects] = await pool.query(`
                SELECT id, name, description, created_at
                FROM french_sub_subjects
                ORDER BY name
            `);
            res.json(subSubjects);
        } catch (error) {
            console.error('Erreur lors de la récupération des sous-matières français:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir une sous-matière par ID
    getFrenchSubSubjectById: async(req, res) => {
        try {
            const [subSubject] = await pool.query(`
                SELECT id, name, description, created_at
                FROM french_sub_subjects
                WHERE id = ?
            `, [req.params.id]);

            if (subSubject.length === 0) {
                return res.status(404).json({ message: 'Sous-matière non trouvée' });
            }

            res.json(subSubject[0]);
        } catch (error) {
            console.error('Erreur lors de la récupération de la sous-matière:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer une nouvelle sous-matière de français
    createFrenchSubSubject: async(req, res) => {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Le nom de la sous-matière est requis' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO french_sub_subjects (name, description) VALUES (?, ?)', [name, description]
            );

            res.status(201).json({
                id: result.insertId,
                message: 'Sous-matière créée avec succès'
            });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'Une sous-matière avec ce nom existe déjà' });
            }
            console.error('Erreur lors de la création de la sous-matière:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour une sous-matière
    updateFrenchSubSubject: async(req, res) => {
        const { name, description } = req.body;
        const { id } = req.params;

        if (!name) {
            return res.status(400).json({ message: 'Le nom de la sous-matière est requis' });
        }

        try {
            const [result] = await pool.query(
                'UPDATE french_sub_subjects SET name = ?, description = ? WHERE id = ?', [name, description, id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Sous-matière non trouvée' });
            }

            res.json({ message: 'Sous-matière mise à jour avec succès' });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'Une sous-matière avec ce nom existe déjà' });
            }
            console.error('Erreur lors de la mise à jour de la sous-matière:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer une sous-matière
    deleteFrenchSubSubject: async(req, res) => {
        try {
            const [result] = await pool.query(
                'DELETE FROM french_sub_subjects WHERE id = ?', [req.params.id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Sous-matière non trouvée' });
            }

            res.json({ message: 'Sous-matière supprimée avec succès' });
        } catch (error) {
            console.error('Erreur lors de la suppression de la sous-matière:', error);
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = frenchSubSubjectController;