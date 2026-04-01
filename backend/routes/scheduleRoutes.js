const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');
const { auth, checkRole } = require('../middleware/auth');

// Routes protégées par authentification
router.use(auth);

// Routes de consultation (accessibles à tous les rôles autorisés)
router.get('/', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), scheduleController.getAllSchedules);
router.get('/:id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), scheduleController.getScheduleById);
router.get('/class/:classId', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), scheduleController.getClassSchedule);
router.get('/teacher/:teacherId', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), scheduleController.getTeacherSchedule);

// Routes pour la gestion des emplois du temps (uniquement éducateur, admin, directeur_general)
router.post('/', checkRole(['éducateur', 'admin', 'directeur_general']), scheduleController.createSchedule);
router.put('/:id', checkRole(['éducateur', 'admin', 'directeur_general']), scheduleController.updateSchedule);
router.delete('/:id', checkRole(['éducateur', 'admin', 'directeur_general']), scheduleController.deleteSchedule);

// Route pour récupérer les coefficients par niveau
router.get('/class/:classId/level-coefficient/:subjectId', checkRole(['éducateur', 'admin', 'directeur_general']), scheduleController.getLevelCoefficient);

module.exports = router;