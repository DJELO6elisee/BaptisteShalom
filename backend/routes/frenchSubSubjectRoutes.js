const express = require('express');
const router = express.Router();
const frenchSubSubjectController = require('../controllers/frenchSubSubjectController');
const { auth } = require('../middleware/auth');

// Toutes les routes nécessitent une authentification
router.use(auth);

// Routes pour les sous-matières de français
router.get('/', frenchSubSubjectController.getAllFrenchSubSubjects);
router.get('/:id', frenchSubSubjectController.getFrenchSubSubjectById);
router.post('/', frenchSubSubjectController.createFrenchSubSubject);
router.put('/:id', frenchSubSubjectController.updateFrenchSubSubject);
router.delete('/:id', frenchSubSubjectController.deleteFrenchSubSubject);

module.exports = router;