const db = require('../config/database');

// GET /api/settings/:key
exports.getSetting = (req, res) => {
    const key = req.params.key;
    console.log('[settingsController] GET /api/settings/' + key);
    db.query('SELECT value FROM settings WHERE `key` = ?', [key], (err, results) => {
        if (err) {
            console.error('[settingsController] Erreur DB:', err);
            return res.status(500).json({ message: 'Erreur serveur', error: err });
        }
        console.log('[settingsController] Résultats DB:', results);
        if (results.length === 0) {
            console.warn('[settingsController] Clé non trouvée:', key);
            return res.status(404).json({ message: 'Clé non trouvée' });
        }
        console.log('[settingsController] Valeur renvoyée:', results[0].value);
        res.json({ key, value: results[0].value });
    });
};

// PATCH /api/settings/:key
exports.updateSetting = (req, res) => {
    const key = req.params.key;
    let { value } = req.body;
    // Forcer la valeur à 0 ou 1 (booléen)
    value = value === true || value === '1' || value === 1 ? '1' : '0';
    db.query('UPDATE settings SET value = ? WHERE `key` = ?', [value, key], (err, result) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Clé non trouvée' });
        res.json({ key, value });
    });
};