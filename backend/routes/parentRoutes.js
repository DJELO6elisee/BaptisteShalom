const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { auth, checkRole } = require('../middleware/auth');

// Middleware de debug pour tracer les requêtes
const debugMiddleware = (req, res, next) => {
    console.log(`🔍 [PARENT ROUTES] Route appelée: ${req.method} ${req.originalUrl}`);
    console.log(`🔍 [PARENT ROUTES] User:`, req.user);
    console.log(`🔍 [PARENT ROUTES] Query params:`, req.query);
    next();
};

// Route pour récupérer les informations du parent connecté
router.get('/me', debugMiddleware, auth, checkRole(['parent']), (req, res, next) => {
    console.log(`✅ [PARENT ROUTES] Route /me appelée avec succès`);
    console.log(`✅ [PARENT ROUTES] User authentifié:`, req.user);
    next();
}, studentController.getParentInfo);

// Route pour récupérer les enfants du parent
router.get('/children', debugMiddleware, auth, checkRole(['parent']), (req, res, next) => {
    console.log(`✅ [PARENT ROUTES] Route /children appelée avec succès`);
    console.log(`✅ [PARENT ROUTES] User authentifié:`, req.user);
    next();
}, studentController.getParentChildren);

// Route de test pour vérifier que les routes des parents fonctionnent
router.get('/test', (req, res) => {
    console.log(`✅ [PARENT ROUTES] Route de test /test appelée`);
    res.json({
        message: 'Route des parents fonctionne correctement',
        timestamp: new Date().toISOString(),
        route: '/api/parents/test'
    });
});

module.exports = router;