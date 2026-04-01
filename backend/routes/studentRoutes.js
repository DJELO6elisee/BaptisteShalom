const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { auth, checkRole } = require('../middleware/auth');
const authController = require('../controllers/authController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const uploadDir = path.join(__dirname, '../uploads/photos');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}


// Configuration de multer pour stocker les photos dans uploads/photos/
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, path.join(__dirname, '../uploads/photos'));
    },
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '_'));
    }
});
const upload = multer({ storage });

// Route de test pour vérifier que le serveur répond
router.get('/test-photo', (req, res) => {
    res.json({ message: 'Route photo accessible', timestamp: new Date().toISOString() });
});

// Route pour servir la photo d'un étudiant (PUBLIQUE - doit être AVANT toutes les autres routes)
router.options('/:id/photo', (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(200).end();
});

router.get('/:id/photo', async(req, res) => {
    try {
        const studentId = req.params.id;
        console.log(`[PHOTO API] Demande de photo pour l'étudiant ID: ${studentId}`);

        // Importer pool depuis le contrôleur
        const pool = require('../config/database');

        const [students] = await pool.query(
            'SELECT photo_path FROM students WHERE id = ?', [studentId]
        );

        console.log(`[PHOTO API] Résultat de la requête:`, students);

        if (students.length === 0) {
            console.log(`[PHOTO API] Étudiant non trouvé: ${studentId}`);
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }

        const photoPath = students[0].photo_path;
        console.log(`[PHOTO API] Photo path trouvé: ${photoPath}`);

        if (!photoPath) {
            console.log(`[PHOTO API] Aucune photo trouvée pour l'étudiant: ${studentId}`);
            return res.status(404).json({ message: 'Aucune photo trouvée' });
        }

        // Construire le chemin complet vers le fichier
        const fullPath = path.join(__dirname, '..', photoPath);
        console.log(`[PHOTO API] Chemin complet du fichier: ${fullPath}`);

        // Vérifier si le fichier existe
        if (!fs.existsSync(fullPath)) {
            console.error(`[PHOTO API] Fichier photo non trouvé: ${fullPath}`);
            return res.status(404).json({ message: 'Fichier photo non trouvé' });
        }

        console.log(`[PHOTO API] Fichier trouvé, envoi en cours...`);

        // Servir le fichier avec les bons headers CORS
        res.setHeader('Content-Type', 'image/jpeg');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Cache-Control', 'public, max-age=31536000');
        res.sendFile(fullPath);

        console.log(`[PHOTO API] Photo envoyée avec succès pour l'étudiant: ${studentId}`);

    } catch (error) {
        console.error('[PHOTO API] Erreur lors de la récupération de la photo:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

// Route de connexion parent (publique, AVANT router.use(auth))
router.post('/auth/parent-login-code', authController.loginParentWithCode);

// Route publique pour inscription en ligne (pas d'authentification)
router.post('/public-register', upload.single('student_photo'), studentController.createStudent);

// Routes protégées par authentification
router.use(auth);

// Route pour obtenir les détails de l'étudiant lié à l'utilisateur connecté (doit être avant /:id)
router.get('/me', checkRole(['student']), require('../controllers/studentController').getMyDetails);

// Route pour obtenir les détails de l'étudiant connecté (toutes infos paiement, classe, etc.)
router.get('/me/details', auth, checkRole(['student']), require('../controllers/studentController').getMyDetails);

// Routes pour l'étudiant connecté (doit être avant /:id)
router.get('/me/grades', checkRole(['student']), studentController.getMyGrades);
router.get('/me/trimester-rank', checkRole(['student']), studentController.getMyTrimesterRank);
router.get('/me/subject-ranks', checkRole(['student']), studentController.getMySubjectRanks);
router.get('/me/class-effectif', checkRole(['student']), studentController.getMyClassEffectif);

// Routes accessibles par tous les utilisateurs authentifiés
router.get('/', checkRole(['admin', 'secretary', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getAllStudents);

// Route alternative pour la liste des étudiants (solution temporaire)
router.get('/list', checkRole(['admin', 'secretary', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getAllStudents);

// Route pour obtenir les statistiques de classe (DOIT ÊTRE AVANT /:id)
router.get('/class-statistics', checkRole(['admin', 'secretary', 'teacher', 'parent', 'student', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getClassStatistics);

// Route pour obtenir le nombre de matières d'une classe
router.get('/class-subjects-count', checkRole(['admin', 'secretary', 'teacher', 'parent', 'student', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getClassSubjectsCount);

router.get('/:id', checkRole(['admin', 'secretary', 'teacher', 'parent', 'student', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentById);
router.get('/:id/grades', checkRole(['admin', 'secretary', 'teacher', 'student', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentGrades);
router.get('/:id/all-grades', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getAllStudentGrades);
router.get('/:id/annual-average', checkRole(['admin', 'secretary', 'teacher', 'student', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getAnnualAverage);
router.get('/:id/schedule', checkRole(['admin', 'secretary', 'teacher', 'student', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentSchedule);
router.get('/:id/payments', checkRole(['admin', 'secretary', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentPayments);
router.get('/:id/classes', checkRole(['admin', 'secretary', 'teacher', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentClasses);
router.get('/:id/trimester-rank', auth, studentController.getTrimesterRank);
router.get('/:id/subject-ranks', auth, studentController.getSubjectRanks);
router.get('/:id/class-effectif', checkRole(['admin', 'secretary', 'teacher', 'parent', 'student', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentClassEffectif);
router.get('/:id/class-effectif-direct', checkRole(['admin', 'secretary', 'teacher', 'parent', 'student', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentClassEffectifDirect);
router.get('/:id/absences', checkRole(['admin', 'secretary', 'teacher', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentAbsences);
router.get('/:id/previous-year-summary', studentController.getStudentPreviousYearSummary);

// Route pour obtenir le résumé financier d'un étudiant
router.get('/:studentId/financial-summary', checkRole(['admin', 'secretary', 'parent', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), studentController.getStudentFinancialSummary);

// Routes accessibles uniquement par l'admin et le secrétariat
router.post('/', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), studentController.createStudent);
router.put('/:id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), upload.single('student_photo'), studentController.updateStudent);
router.delete('/:id', checkRole(['admin', 'directeur_general']), studentController.deleteStudent);

// Route pour récupérer les inscriptions en ligne (accessible par l'admin)
router.get('/online-registrations', checkRole(['admin', 'directeur_general']), studentController.getOnlineRegistrations);

// Route pour finaliser une inscription (accessible par l'admin)
router.post('/:id/finalize', checkRole(['admin', 'directeur_general']), studentController.finalizeRegistration);

// Route pour obtenir les détails d'un étudiant (accessible par l'admin)
router.get('/:id/details', checkRole(['admin', 'directeur_general']), studentController.getStudentDetails);

// Route pour la réinscription (accessible par admin et secrétaire)
router.post('/:id/reinscription', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), studentController.reinscribeStudent);

// Route pour obtenir les inscriptions par utilisateur (accessible par admin et directeur)
router.get('/enrollments/by-user/:userId', checkRole(['admin', 'directeur_general']), studentController.getEnrollmentsByUser);

// Route pour obtenir toutes les inscriptions avec statistiques (accessible par admin et directeur)
router.get('/enrollments/all', checkRole(['admin', 'directeur_general']), studentController.getAllEnrollmentsForStats);

// Route pour générer un reçu d'inscription en HTML (accessible par admin et secrétaire)
router.get('/enrollments/:enrollmentId/receipt', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), studentController.generateEnrollmentReceipt);

module.exports = router;