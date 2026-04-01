const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { auth, checkRole, checkTeacherStatus } = require('../middleware/auth');

// Routes protégées par authentification
router.use(auth);

// Middleware pour vérifier le statut des professeurs (appliqué à toutes les routes)
router.use(checkTeacherStatus);

// Route pour récupérer les infos du professeur connecté
router.get('/me', checkRole(['teacher']), teacherController.getMe);

// Route pour obtenir les classes du professeur connecté (doit être AVANT les routes dynamiques)
router.get('/classes', checkRole(['teacher']), teacherController.getMyClasses);

// Routes accessibles par tous les utilisateurs authentifiés
router.get('/', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.getAllTeachers);
router.get('/:id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.getTeacherById);
router.get('/:id/courses', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general']), teacherController.getTeacherCourses);
router.get('/:id/schedule', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general']), teacherController.getTeacherSchedule);
router.get('/:id/subjects', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general']), teacherController.getSubjectsForTeacher);
// router.get('/:id/evaluations', checkRole(['admin', 'secretary', 'teacher']), teacherController.getTeacherEvaluations);
router.get('/:id/teaching-schedule', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general']), teacherController.getTeachingSchedule);

// Routes accessibles uniquement par l'admin et le secrétariat
router.post('/', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.createTeacher);
router.put('/:id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.updateTeacher);
router.delete('/:id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.deleteTeacher);

// Nouvelles routes pour la gestion du statut et des détails
router.patch('/:id/toggle-status', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.toggleTeacherStatus);
router.get('/:id/details', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), teacherController.getTeacherDetails);

// Route pour ajouter une note à un élève pour une classe (sans évaluation)
router.post('/grades', checkRole(['teacher', 'directeur_etudes', 'directeur_general']), teacherController.addGrade);

// Route pour ajouter des notes de conduite (autorise admin et secretary)
router.post('/conduct-grades', checkRole(['admin', 'secretary', 'teacher', 'éducateur', 'directeur_etudes', 'directeur_general']), teacherController.addConductGrade);

// Modifier une note
router.put('/grades/:id', checkRole(['teacher', 'admin', 'directeur_etudes', 'directeur_general']), teacherController.updateGrade);
// Supprimer une note
router.delete('/grades/:id', checkRole(['teacher', 'admin', 'directeur_etudes', 'directeur_general']), teacherController.deleteGrade);

// Route pour récupérer les classes où le prof enseigne une matière donnée
router.get('/:id/subjects/:subjectId/classes', checkRole(['teacher', 'directeur_etudes', 'directeur_general']), teacherController.getClassesForSubject);

// Route pour publier les notes
router.post('/publish-grades', checkRole(['teacher', 'directeur_etudes', 'directeur_general']), teacherController.publishGrades);

module.exports = router;