const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const pool = require('./config/database');
const { auth } = require('./middleware/auth');

// Configuration
dotenv.config();
const app = express();

// Log de démarrage du serveur
console.log('=== [DEBUG] Backend démarré ===');
console.log('=== [DEBUG] Chemin du fichier server.js :', __filename);
console.log('=== [DEBUG] Date/heure de démarrage :', new Date().toISOString());

// Middleware pour logger chaque requête entrante
app.use((req, res, next) => {
    console.log(`[DEBUG] Requête entrante : ${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Middleware
app.use(cors({
    origin: function(origin, callback) {
        // Autoriser les requêtes sans origine (comme les applications mobiles)
        if (!origin) return callback(null, true);

        const allowedOrigins = [
            'http://localhost:3000',
            'http://127.0.0.1:3000',
            'http://localhost:3001',
            'http://127.0.0.1:3001',
            'http://localhost:5173', // Vite dev server
            'http://127.0.0.1:5173',
            'http://localhost:8080',
            'http://127.0.0.1:8080',
            'http://localhost:4173', // Vite preview
            'http://127.0.0.1:4173',
            'https://2ise-groupe.com',
            'https://www.2ise-groupe.com',
            'https://baptisteshalom.ci',
            'https://www.baptisteshalom.ci'
        ];

        // Autoriser tous les ports localhost pour le développement
        if (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
            return callback(null, true);
        }

        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            console.log('CORS blocked origin:', origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Origin', 'Accept'],
    exposedHeaders: ['Content-Length', 'X-Requested-With']
}));
app.use(express.json());

// Servir les fichiers statiques pour les photos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Middleware de logging pour déboguer
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - Origin: ${req.headers.origin}`);

    // Logger le body pour les requêtes POST/PUT
    if ((req.method === 'POST' || req.method === 'PUT') && req.body && Object.keys(req.body).length > 0) {
        console.log(`[DEBUG] Body de la requête ${req.method} ${req.url}:`, JSON.stringify(req.body, null, 2));
    }

    next();
});

// Middleware pour gérer les erreurs CORS
app.use((err, req, res, next) => {
    if (err.message === 'Not allowed by CORS') {
        console.log('CORS Error:', err.message, 'Origin:', req.headers.origin);
        return res.status(403).json({
            message: 'CORS Error: Origin not allowed',
            origin: req.headers.origin,
            allowedOrigins: ['localhost', '127.0.0.1', '2ise-groupe.com']
        });
    }
    next(err);
});

// Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const classRoutes = require('./routes/classRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const absenceRoutes = require('./routes/absenceRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const courseRoutes = require('./routes/courseRoutes');
const eventRoutes = require('./routes/eventRoutes');
// const gradeRoutes = require('./routes/gradeRoutes');
const classSubjectRoutes = require('./routes/classSubjectRoutes');
const discountRoutes = require('./routes/discountRoutes');
const reportCardRoutes = require('./routes/reportCardRoutes');
const trimesterRoutes = require('./routes/trimesterRoutes');
const informationRoutes = require('./routes/informationRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const schoolYearRoutes = require('./routes/schoolYearRoutes');
const parentRoutes = require('./routes/parentRoutes');
const checkRoutes = require('./routes/checkRoutes');
const pushRoutes = require('./routes/pushRoutes');
const installmentRoutes = require('./routes/installmentRoutes');
const levelRoutes = require('./routes/levelRoutes');
const frenchSubSubjectRoutes = require('./routes/frenchSubSubjectRoutes');
const roomRoutes = require('./routes/roomRoutes');
const annexFeeRoutes = require('./routes/annexFeeRoutes');

// Routes publiques pour les settings (sans authentification) - DOIT ÊTRE AVANT LES ROUTES PROTÉGÉES
app.get('/api/public/settings/inscriptions/status', async(req, res) => {
    console.log('[SETTINGS] GET /api/public/settings/inscriptions/status - Début de la requête');
    try {
        const [rows] = await pool.execute(
            'SELECT inscriptions_open FROM settings WHERE id = 1'
        );

        console.log('[SETTINGS] Résultat de la requête DB:', rows);

        if (rows.length > 0) {
            const result = { inscriptionsOpen: rows[0].inscriptions_open === 1 };
            console.log('[SETTINGS] Réponse:', result);
            res.json(result);
        } else {
            // Si aucune configuration n'existe, créer une par défaut
            console.log('[SETTINGS] Aucune configuration trouvée, création par défaut');
            await pool.execute(
                'INSERT INTO settings (id, inscriptions_open) VALUES (1, 0)'
            );
            res.json({ inscriptionsOpen: false });
        }
    } catch (error) {
        console.error('[SETTINGS] Erreur lors de la récupération du statut des inscriptions:', error);
        res.status(500).json({
            error: 'Erreur lors de la récupération du statut des inscriptions',
            inscriptionsOpen: false
        });
    }
});

app.put('/api/public/settings/inscriptions/status', async(req, res) => {
    console.log('[SETTINGS] PUT /api/public/settings/inscriptions/status - Début de la requête');
    console.log('[SETTINGS] Body:', req.body);

    try {
        const { inscriptionsOpen } = req.body;

        // Vérifier si une configuration existe
        const [existingRows] = await pool.execute(
            'SELECT id FROM settings WHERE id = 1'
        );

        if (existingRows.length > 0) {
            // Mettre à jour la configuration existante
            console.log('[SETTINGS] Mise à jour de la configuration existante');
            await pool.execute(
                'UPDATE settings SET inscriptions_open = ? WHERE id = 1', [inscriptionsOpen ? 1 : 0]
            );
        } else {
            // Créer une nouvelle configuration
            console.log('[SETTINGS] Création d\'une nouvelle configuration');
            await pool.execute(
                'INSERT INTO settings (id, inscriptions_open) VALUES (1, ?)', [inscriptionsOpen ? 1 : 0]
            );
        }

        const result = {
            success: true,
            message: `Inscriptions ${inscriptionsOpen ? 'ouvertes' : 'fermées'} avec succès`,
            inscriptionsOpen
        };

        console.log('[SETTINGS] Réponse:', result);
        res.json(result);
    } catch (error) {
        console.error('[SETTINGS] Erreur lors de la mise à jour du statut des inscriptions:', error);
        res.status(500).json({
            error: 'Erreur lors de la mise à jour du statut des inscriptions'
        });
    }
});

// Utilisation des routes (après les routes publiques)
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/payments/checks', checkRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/absences', absenceRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/events', eventRoutes);
// app.use('/api/grades', gradeRoutes);
app.use('/api', classSubjectRoutes);
app.use('/api/discounts', discountRoutes);
app.use('/api/report-cards', reportCardRoutes);
app.use('/api/trimesters', trimesterRoutes);
app.use('/api/levels', levelRoutes);
// app.use('/api', informationRoutes); // Temporarily disabled - informations table doesn't exist
app.use('/api/school-years', schoolYearRoutes);
app.use('/api/parents', parentRoutes);
app.use('/api/push', pushRoutes);
app.use('/api/installments', installmentRoutes);
app.use('/api/french-sub-subjects', frenchSubSubjectRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/annex-fees', annexFeeRoutes);
// app.use('/api/settings', settingsRoutes);

// Test route pour vérifier si le serveur Node.js fonctionne
app.get('/api/ping', (req, res) => {
    console.log('[PING] Route /api/ping appelée');
    res.json({
        message: 'Node.js server is running!',
        timestamp: new Date().toISOString(),
        env: process.env.NODE_ENV || 'development'
    });
});



// Route de base pour vérifier que le serveur fonctionne
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenue sur l\'API du système de gestion scolaire' });
});

// Route de santé publique (sans authentification)
app.get('/api/public/health', async(req, res) => {
    try {
        const connection = await pool.getConnection();
        connection.release();

        // Récupérer l'année scolaire courante
        const { getCurrentSchoolYear } = require('./config/schoolYear');
        const currentSchoolYear = getCurrentSchoolYear();

        res.json({
            status: 'success',
            message: 'API accessible',
            current_school_year: currentSchoolYear,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Erreur de connexion à la base de données',
            error: error.message
        });
    }
});



// Route pour vérifier la connexion à la base de données
app.get('/api/health', async(req, res) => {
    try {
        const connection = await pool.getConnection();
        connection.release();

        // Récupérer l'année scolaire courante
        const { getCurrentSchoolYear } = require('./config/schoolYear');
        const currentSchoolYear = getCurrentSchoolYear();

        res.json({
            status: 'success',
            message: 'Connexion à la base de données établie avec succès',
            database: process.env.DB_NAME || 'gestion_scolaire',
            host: process.env.DB_HOST || 'localhost',
            current_school_year: currentSchoolYear,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Erreur de connexion à la base de données',
            error: error.message
        });
    }
});

// Servir le frontend (SPA) pour les routes non-API : évite 404 sur /secretary/dashboard etc.
// Ordre des chemins testés : FRONTEND_BUILD_PATH (env) > ../gestion-scolaire/build > ./public
const possiblePaths = [
    process.env.FRONTEND_BUILD_PATH,
    path.join(__dirname, '..', 'gestion-scolaire', 'build'),
    path.join(__dirname, 'public')
].filter(Boolean);
let frontendBuildPath = null;
for (const p of possiblePaths) {
    if (p && fs.existsSync(p)) {
        frontendBuildPath = p;
        console.log('📁 Frontend SPA servi depuis:', frontendBuildPath);
        break;
    }
}
if (frontendBuildPath) {
    app.use(express.static(frontendBuildPath));
    app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
        res.sendFile(path.join(frontendBuildPath, 'index.html'));
    });
} else {
    console.warn('⚠️ Aucun dossier frontend trouvé (FRONTEND_BUILD_PATH, ../gestion-scolaire/build ou ./public). Routes type /secretary/dashboard renverront 404.');
}

// Gestion des erreurs 404 (routes API non trouvées)
app.use((req, res) => {
    res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Une erreur est survenue sur le serveur' });
});

// Vérification de la connexion à la base de données avant de démarrer le serveur
async function startServer() {
    try {
        // Test de la connexion
        const connection = await pool.getConnection();
        console.log('✅ Connexion à la base de données établie avec succès');
        connection.release();

        console.log('JWT_SECRET chargé:', process.env.JWT_SECRET);

        // Démarrage du serveur
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`🚀 Serveur démarré sur le port ${PORT}`);
            console.log(`📝 Base de données: ${process.env.DB_NAME || 'gestion_scolaire'}`);
            console.log(`🌐 Host: ${process.env.DB_HOST || 'localhost'}`);
        });
    } catch (error) {
        console.error('❌ Erreur de connexion à la base de données:', error.message);
        process.exit(1); // Arrêt du processus en cas d'erreur de connexion
    }
}

// Démarrage du serveur
startServer();