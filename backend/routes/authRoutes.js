const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth, checkRole } = require('../middleware/auth');


// Route d'inscription
router.post('/register', authController.register);

// Route d'inscription d'administrateur (réservé aux secrétaires et admins)
router.post('/register-admin', auth, checkRole(['admin', 'secretary']), authController.registerAdmin);

// Routes pour la gestion des administrateurs
router.get('/admins', auth, checkRole(['admin', 'secretary']), authController.getAdmins);
router.put('/admins/:id', auth, checkRole(['admin', 'secretary']), authController.updateAdmin);
router.delete('/admins/:id', auth, checkRole(['admin', 'secretary']), authController.deleteAdmin);

// Route pour récupérer tous les utilisateurs (pour l'historique)
router.get('/users', auth, checkRole(['admin', 'directeur_general', 'comptable']), authController.getUsers);



// Route de connexion
router.post('/login', authController.login);

// Route de connexion avec code et nom (étudiant ou professeur)
router.post('/login-code', authController.loginWithCode);

// Route de connexion parent avec code et nom
router.post('/login-parent-code', authController.loginParentWithCode);

// Route de vérification du token
router.get('/verify', auth, checkRole(['student', 'teacher', 'parent', 'admin', 'secretary']), authController.verifyToken);

// Route de changement de mot de passe
router.post('/change-password', auth, checkRole(['student', 'teacher', 'parent', 'admin', 'secretary']), authController.changePassword);

// GET /api/auth/me
router.get('/me', auth, checkRole(['student', 'teacher', 'parent', 'admin', 'secretary']), authController.getProfile);

module.exports = router;