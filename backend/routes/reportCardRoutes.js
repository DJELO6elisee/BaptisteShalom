const express = require('express');
const router = express.Router();
const { publishReportCard, isReportCardPublished, getStudentPublishedBulletins, getPublishedBulletinDetails } = require('../controllers/reportCardController');
const { verifyToken, isAdminOrSecretary } = require('../middleware/authMiddleware');

// Publier un bulletin (admin/secrétaire)
router.post('/publish', verifyToken, isAdminOrSecretary, publishReportCard);

// Vérifier si un bulletin est publié (accessible à tout utilisateur connecté)
router.get('/published', verifyToken, isReportCardPublished);

// Obtenir les bulletins publiés pour un étudiant (pour les parents et étudiants)
router.get('/student-bulletins', verifyToken, getStudentPublishedBulletins);

// Obtenir les détails d'un bulletin publié spécifique (pour les parents et étudiants)
router.get('/bulletin-details', verifyToken, getPublishedBulletinDetails);

module.exports = router;