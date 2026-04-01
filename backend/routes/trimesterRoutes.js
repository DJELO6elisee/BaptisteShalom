const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Obtenir tous les trimestres
router.get('/', async(req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM trimesters');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Créer un trimestre
router.post('/', async(req, res) => {
    const { name, start_date, end_date } = req.body;
    if (!name) return res.status(400).json({ message: 'Le nom est requis.' });
    try {
        await pool.query('INSERT INTO trimesters (name, is_open, start_date, end_date) VALUES (?, 0, ?, ?)', [name, start_date, end_date]);
        res.status(201).json({ message: 'Trimestre créé.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Modifier un trimestre (nom et dates)
router.patch('/:id', async(req, res) => {
    const { name, start_date, end_date } = req.body;
    try {
        await pool.query('UPDATE trimesters SET name = ?, start_date = ?, end_date = ? WHERE id = ?', [name, start_date, end_date, req.params.id]);
        res.json({ message: 'Trimestre mis à jour.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Ouvrir un trimestre
router.patch('/:id/open', async(req, res) => {
    try {
        await pool.query('UPDATE trimesters SET is_open = 1 WHERE id = ?', [req.params.id]);
        res.json({ message: 'Trimestre ouvert.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Fermer un trimestre
router.patch('/:id/close', async(req, res) => {
    try {
        await pool.query('UPDATE trimesters SET is_open = 0 WHERE id = ?', [req.params.id]);
        res.json({ message: 'Trimestre fermé.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Obtenir l'ID d'un trimestre par son nom
router.get('/by-name/:name', async(req, res) => {
    try {
        const { name } = req.params;
        console.log(`[TRIMESTER API] Recherche du trimestre par nom: "${name}"`);
        
        const [rows] = await pool.query('SELECT id, name, is_open FROM trimesters WHERE name = ?', [name]);
        
        if (rows.length > 0) {
            const result = { 
                id: rows[0].id,
                name: rows[0].name,
                is_open: rows[0].is_open
            };
            console.log(`[TRIMESTER API] Trimestre trouvé:`, result);
            res.json(result);
        } else {
            console.log(`[TRIMESTER API] Aucun trimestre trouvé pour le nom: "${name}"`);
            res.status(404).json({ 
                message: 'Trimestre non trouvé',
                searched_name: name,
                available_trimesters: await getAvailableTrimesters()
            });
        }
    } catch (err) {
        console.error('[TRIMESTER API] Erreur lors de la recherche du trimestre:', err);
        res.status(500).json({ 
            message: err.message,
            searched_name: req.params.name
        });
    }
});

// Fonction helper pour récupérer tous les trimestres disponibles
async function getAvailableTrimesters() {
    try {
        const [rows] = await pool.query('SELECT id, name FROM trimesters ORDER BY id');
        return rows;
    } catch (err) {
        console.error('[TRIMESTER API] Erreur lors de la récupération des trimestres disponibles:', err);
        return [];
    }
}

module.exports = router;