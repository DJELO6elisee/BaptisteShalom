const express = require('express');
const router = express.Router();
const { auth, checkRole } = require('../middleware/auth');
const {
    getAllChecks,
    approveCheck,
    rejectCheck,
    createCheck,
    getChecksByUser
} = require('../controllers/checkController');

// Récupérer tous les chèques (admin, directeur, comptable)
router.get('/', auth, checkRole(['admin', 'directeur_general', 'comptable']), getAllChecks);

// Approuver un chèque (admin, directeur, comptable)
router.post('/:id/approve', auth, checkRole(['admin', 'directeur_general', 'comptable']), approveCheck);

// Rejeter un chèque (admin, directeur, comptable)
router.post('/:id/reject', auth, checkRole(['admin', 'directeur_general', 'comptable']), rejectCheck);

// Créer un nouveau chèque (étudiants)
router.post('/', auth, createCheck);

// Récupérer les chèques par utilisateur
router.get('/by-user/:userId', auth, checkRole(['admin', 'directeur_general', 'comptable', 'secretary']), getChecksByUser);

module.exports = router;