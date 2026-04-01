const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Middleware pour logger les requêtes (optionnel)
router.use((req, res, next) => {
    console.log(`[SETTINGS] ${req.method} ${req.path} - ${new Date().toISOString()}`);
    console.log(`[SETTINGS] Headers:`, req.headers);
    next();
});

// Route de test simple (PUBLIQUE)
router.get('/test', (req, res) => {
    console.log('[SETTINGS] GET /test - Route de test');
    res.json({ message: 'Route settings accessible', timestamp: new Date().toISOString() });
});

// Route pour obtenir le statut des inscriptions (PUBLIQUE)
router.get('/inscriptions/status', async(req, res) => {
    console.log('[SETTINGS] GET /inscriptions/status - Début de la requête');
    try {
        const [rows] = await pool.execute(
            'SELECT inscriptions_open FROM settings WHERE id = 1'
        );

        console.log('[SETTINGS] Résultat de la requête DB:', rows);

        if (rows.length > 0) {
            const result = { inscriptionsOpen: rows[0].inscriptions_open === 1 };
            console.log('[SETTINGS] Réponse:', result);
            res.json(result);
        } else {
            // Si aucune configuration n'existe, créer une par défaut
            console.log('[SETTINGS] Aucune configuration trouvée, création par défaut');
            await pool.execute(
                'INSERT INTO settings (id, inscriptions_open) VALUES (1, 0)'
            );
            res.json({ inscriptionsOpen: false });
        }
    } catch (error) {
        console.error('[SETTINGS] Erreur lors de la récupération du statut des inscriptions:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération du statut des inscriptions',
            inscriptionsOpen: false
        });
    }
});

// Route pour mettre à jour le statut des inscriptions (PUBLIQUE)
router.put('/inscriptions/status', async(req, res) => {
    console.log('[SETTINGS] PUT /inscriptions/status - Début de la requête');
    console.log('[SETTINGS] Body:', req.body);

    try {
        const { inscriptionsOpen } = req.body;

        // Vérifier si une configuration existe
        const [existingRows] = await pool.execute(
            'SELECT id FROM settings WHERE id = 1'
        );

        if (existingRows.length > 0) {
            // Mettre à jour la configuration existante
            console.log('[SETTINGS] Mise à jour de la configuration existante');
            await pool.execute(
                'UPDATE settings SET inscriptions_open = ? WHERE id = 1', [inscriptionsOpen ? 1 : 0]
            );
        } else {
            // Créer une nouvelle configuration
            console.log('[SETTINGS] Création d\'une nouvelle configuration');
            await pool.execute(
                'INSERT INTO settings (id, inscriptions_open) VALUES (1, ?)', [inscriptionsOpen ? 1 : 0]
            );
        }

        const result = {
            success: true,
            message: `Inscriptions ${inscriptionsOpen ? 'ouvertes' : 'fermées'} avec succès`,
            inscriptionsOpen
        };

        console.log('[SETTINGS] Réponse:', result);
        res.json(result);
    } catch (error) {
        console.error('[SETTINGS] Erreur lors de la mise à jour du statut des inscriptions:', error);
        res.status(500).json({
            error: 'Erreur lors de la mise à jour du statut des inscriptions'
        });
    }
});

module.exports = router;