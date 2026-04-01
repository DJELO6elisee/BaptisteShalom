const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { auth, checkRole } = require('../middleware/auth');

// Middleware pour logger les requêtes
router.use((req, res, next) => {
    console.log(`[SCHOOL_YEARS] ${req.method} ${req.path} - ${new Date().toISOString()}`);
    next();
});

// Route pour obtenir toutes les années scolaires
router.get('/', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM school_years ORDER BY start_date DESC'
        );
        res.json(rows);
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la récupération des années scolaires:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des années scolaires' });
    }
});

// Route pour obtenir l'année scolaire courante (PUBLIQUE)
router.get('/current', async(req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM school_years WHERE is_current = 1 LIMIT 1'
        );

        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            // Si aucune année courante n'est définie, créer automatiquement
            const { getCurrentSchoolYear } = require('../config/schoolYear');
            const currentYear = getCurrentSchoolYear();
            const currentDate = new Date();
            const startDate = new Date(currentDate.getFullYear(), 8, 1); // 1er septembre
            const endDate = new Date(currentDate.getFullYear() + 1, 5, 30); // 30 juin

            const [insertResult] = await pool.execute(
                'INSERT INTO school_years (name, start_date, end_date, is_active, is_current) VALUES (?, ?, ?, 1, 1)', [currentYear, startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]]
            );

            const [newYear] = await pool.execute(
                'SELECT * FROM school_years WHERE id = ?', [insertResult.insertId]
            );

            res.json(newYear[0]);
        }
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la récupération de l\'année courante:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération de l\'année courante' });
    }
});

// Route pour obtenir une année scolaire par son nom (PUBLIQUE)
router.get('/by-name/:name', async(req, res) => {
    try {
        const { name } = req.params;
        const [rows] = await pool.execute(
            'SELECT * FROM school_years WHERE name = ? LIMIT 1', [name]
        );

        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            // Si l'année n'existe pas dans la base, retourner une année active par défaut
            // (pour permettre la modification des notes de l'année courante)
            res.json({
                name: name,
                is_active: true,
                is_current: true
            });
        }
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la récupération de l\'année scolaire par nom:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération de l\'année scolaire' });
    }
});

// Route pour créer une nouvelle année scolaire
router.post('/', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const { name, start_date, end_date, is_active, inscriptions_open } = req.body;

        // Vérifier si l'année scolaire existe déjà
        const [existing] = await pool.execute(
            'SELECT id FROM school_years WHERE name = ?', [name]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'Une année scolaire avec ce nom existe déjà' });
        }

        // Si c'est la première année scolaire ou si elle est marquée comme active,
        // désactiver toutes les autres années
        if (is_active) {
            await pool.execute('UPDATE school_years SET is_active = 0, is_current = 0');
        }

        const [result] = await pool.execute(
            'INSERT INTO school_years (name, start_date, end_date, is_active, is_current) VALUES (?, ?, ?, ?, ?)', [name, start_date, end_date, is_active ? 1 : 0, is_active ? 1 : 0]
        );

        res.status(201).json({
            id: result.insertId,
            name,
            start_date,
            end_date,
            is_active,
            is_current: is_active
        });
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la création de l\'année scolaire:', error);
        res.status(500).json({ error: 'Erreur lors de la création de l\'année scolaire' });
    }
});

// Route pour mettre à jour une année scolaire
router.put('/:id', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const { id } = req.params;
        const { name, start_date, end_date, is_active, inscriptions_open } = req.body;

        // Vérifier si l'année scolaire existe
        const [existing] = await pool.execute(
            'SELECT * FROM school_years WHERE id = ?', [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Année scolaire non trouvée' });
        }

        const year = existing[0];

        // Si l'année scolaire est fermée (non active), empêcher toute modification
        if (!year.is_active) {
            return res.status(403).json({
                error: 'Impossible de modifier une année scolaire fermée'
            });
        }

        // Si on active cette année, désactiver les autres
        if (is_active && !year.is_active) {
            await pool.execute('UPDATE school_years SET is_active = 0, is_current = 0');
        }

        await pool.execute(
            'UPDATE school_years SET name = ?, start_date = ?, end_date = ?, is_active = ?, is_current = ? WHERE id = ?', [name, start_date, end_date, is_active ? 1 : 0, is_active ? 1 : 0, id]
        );

        res.json({
            id: parseInt(id),
            name,
            start_date,
            end_date,
            is_active,
            is_current: is_active
        });
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la mise à jour de l\'année scolaire:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'année scolaire' });
    }
});

// Route pour fermer une année scolaire
router.put('/:id/close', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const { id } = req.params;

        // Vérifier si l'année scolaire existe
        const [existing] = await pool.execute(
            'SELECT * FROM school_years WHERE id = ?', [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Année scolaire non trouvée' });
        }

        const year = existing[0];

        // Si l'année est déjà fermée
        if (!year.is_active) {
            return res.status(400).json({ error: 'Cette année scolaire est déjà fermée' });
        }

        // Fermer l'année scolaire
        await pool.execute(
            'UPDATE school_years SET is_active = 0, is_current = 0 WHERE id = ?', [id]
        );

        res.json({
            message: `L'année scolaire ${year.name} a été fermée avec succès`,
            year: {...year, is_active: false, is_current: false }
        });
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la fermeture de l\'année scolaire:', error);
        res.status(500).json({ error: 'Erreur lors de la fermeture de l\'année scolaire' });
    }
});



// Route pour supprimer une année scolaire (seulement si elle est fermée)
router.delete('/:id', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const { id } = req.params;

        // Vérifier si l'année scolaire existe
        const [existing] = await pool.execute(
            'SELECT * FROM school_years WHERE id = ?', [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Année scolaire non trouvée' });
        }

        const year = existing[0];

        // Empêcher la suppression d'une année scolaire active
        if (year.is_active) {
            return res.status(403).json({
                error: 'Impossible de supprimer une année scolaire active'
            });
        }

        // Vérifier s'il y a des données liées à cette année scolaire
        const [students] = await pool.execute(
            'SELECT COUNT(*) as count FROM students WHERE school_year = ?', [year.name]
        );

        if (students[0].count > 0) {
            return res.status(400).json({
                error: 'Impossible de supprimer cette année scolaire car elle contient des données'
            });
        }

        await pool.execute('DELETE FROM school_years WHERE id = ?', [id]);

        res.json({
            message: `L'année scolaire ${year.name} a été supprimée avec succès`
        });
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la suppression de l\'année scolaire:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression de l\'année scolaire' });
    }
});

// Route pour générer automatiquement l'année scolaire courante
router.post('/generate-current', auth, checkRole(['admin', 'secretary']), async(req, res) => {
    try {
        const { getCurrentSchoolYear } = require('../config/schoolYear');
        const currentYear = getCurrentSchoolYear();
        const currentDate = new Date();
        const startDate = new Date(currentDate.getFullYear(), 8, 1); // 1er septembre
        const endDate = new Date(currentDate.getFullYear() + 1, 5, 30); // 30 juin

        // Vérifier si l'année courante existe déjà
        const [existing] = await pool.execute(
            'SELECT * FROM school_years WHERE name = ?', [currentYear]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                error: 'L\'année scolaire courante existe déjà'
            });
        }

        // Désactiver toutes les autres années
        await pool.execute('UPDATE school_years SET is_active = 0, is_current = 0');

        // Créer la nouvelle année scolaire courante
        const [result] = await pool.execute(
            'INSERT INTO school_years (name, start_date, end_date, is_active, is_current) VALUES (?, ?, ?, 1, 1)', [currentYear, startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]]
        );

        const [newYear] = await pool.execute(
            'SELECT * FROM school_years WHERE id = ?', [result.insertId]
        );

        res.status(201).json({
            message: `Année scolaire courante ${currentYear} générée avec succès`,
            year: newYear[0]
        });
    } catch (error) {
        console.error('[SCHOOL_YEARS] Erreur lors de la génération de l\'année courante:', error);
        res.status(500).json({ error: 'Erreur lors de la génération de l\'année courante' });
    }
});

module.exports = router;