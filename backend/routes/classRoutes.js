const express = require('express');
const router = express.Router();
const classController = require('../controllers/classController');
const { auth, checkRole } = require('../middleware/auth');

// Routes protégées par authentification
router.use(auth);

// Routes accessibles par tous les utilisateurs authentifiés
router.get('/', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getAllClasses);

// Route alternative pour la liste des classes (solution temporaire)
router.get('/list', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getAllClasses);
router.get('/check-amount', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.checkAmountForLevel);
router.get('/effectif', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassEffectif);
router.get('/:id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassById);
router.get('/:id/students', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassStudents);
router.get('/:id/students-grades', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getClassStudentsGrades);
router.get('/:id/students-detailed-grades', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getClassStudentsDetailedGrades);
router.get('/:id/courses', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassCourses);
router.get('/:id/schedule', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassSchedule);
router.get('/:id/teachers', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassTeachers);
router.get('/:id/teachers-schedule', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassTeachersFromSchedule);
router.get('/teachers/all', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getAllTeachers);
router.get('/:id/grades', classController.getGradesForClass);

// Routes accessibles uniquement par l'admin, directeur général et éducateur
router.post('/', checkRole(['admin', 'directeur_etudes', 'directeur_general', 'éducateur']), classController.createClass);
router.put('/:id', checkRole(['admin', 'directeur_etudes', 'directeur_general', 'éducateur']), classController.updateClass);
router.put('/:id/publish-timetable', checkRole(['admin', 'directeur_etudes', 'directeur_general', 'éducateur']), classController.publishTimetable);
router.delete('/:id', checkRole(['admin', 'directeur_general']), classController.deleteClass);

// Routes pour la gestion des inscriptions
router.post('/:id/enroll', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.enrollStudent);
router.post('/:id/unenroll', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.unenrollStudent);

// Notifier les étudiants d'une classe
router.post('/:id/notify-students', checkRole(['teacher', 'directeur_etudes', 'directeur_general']), classController.notifyStudents);

// Transmettre notes & moyennes à l'admin
router.post('/:id/submit-to-admin', checkRole(['teacher', 'directeur_etudes', 'directeur_general']), classController.submitToAdmin);

// Route pour publier les bulletins d'une classe
router.post('/:id/publish-bulletins', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.publishBulletins);

// Route pour vérifier si les bulletins sont publiés
router.get('/:id/bulletins-published', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general']), classController.checkBulletinsPublished);

// Routes pour les modalités de paiement (utilise getClassInstallments à la place)
router.get('/:id/payment-modalities', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getClassInstallments);

// Routes pour les versements
router.get('/:id/installments', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), classController.getClassInstallments);

// Route pour récupérer les modalités de paiement par défaut pour un niveau
router.get('/level/:level/default-modalities', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getDefaultPaymentModalitiesForLevel);

// Route pour récupérer les modalités de paiement par niveau
router.get('/level/:level_name/payment-modalities', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getPaymentModalitiesForLevel);

// Route pour récupérer les années scolaires disponibles
router.get('/school-years/available', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), classController.getAvailableSchoolYears);

module.exports = router;