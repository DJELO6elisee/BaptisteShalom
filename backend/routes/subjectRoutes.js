const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');

// Routes principales pour les matières
router.get('/', subjectController.getAllSubjects);
router.get('/:id', subjectController.getSubjectById);
router.get('/department/:department', subjectController.getSubjectsByDepartment);
router.get('/stats', subjectController.getSubjectStats);
router.get('/:subjectId/teachers', subjectController.getTeachersForSubject);

// Routes pour la gestion des matières
router.post('/', subjectController.createSubject);
router.put('/:id', subjectController.updateSubject);
router.delete('/:id', subjectController.deleteSubject);

module.exports = router;