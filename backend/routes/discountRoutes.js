const express = require('express');
const router = express.Router();
const discountController = require('../controllers/discountController');
const { auth, checkRole } = require('../middleware/auth');

// Middleware de debug pour tracer les requêtes
const debugMiddleware = (req, res, next) => {
    console.log(`🔍 [DISCOUNT ROUTES] Route appelée: ${req.method} ${req.originalUrl}`);
    console.log(`🔍 [DISCOUNT ROUTES] Params:`, req.params);
    console.log(`🔍 [DISCOUNT ROUTES] Query:`, req.query);
    next();
};

// Routes publiques (accessibles sans authentification)
router.get('/types', debugMiddleware, discountController.getAllDiscountTypes);
router.get('/student/:studentId', debugMiddleware, (req, res, next) => {
    console.log(`⚠️  [DISCOUNT ROUTES] Route /student/:studentId appelée avec studentId: ${req.params.studentId}`);
    next();
}, discountController.getStudentDiscounts);
router.get('/student/:studentId/info', debugMiddleware, discountController.getStudentInfo);
router.get('/student/:studentId/calculate', debugMiddleware, discountController.calculateStudentDiscounts);
router.get('/payment/:paymentId/history', debugMiddleware, discountController.getPaymentDiscountHistory);

// Routes protégées (nécessitent une authentification)
router.use(auth);

// Routes pour les types de réductions (admin et secrétaire seulement)
router.post('/types', checkRole(['admin', 'secretary']), discountController.createDiscountType);

// Routes pour les bons/prises en charge des étudiants
router.get('/', checkRole(['admin', 'secretary', 'comptable']), discountController.getAllStudentDiscounts);
router.post('/student', checkRole(['admin', 'secretary']), discountController.createStudentDiscount);
router.put('/:id/approve', checkRole(['admin', 'secretary']), discountController.approveStudentDiscount);
router.put('/:id/deactivate', checkRole(['admin', 'secretary']), discountController.deactivateStudentDiscount);

// Routes pour les applications et statistiques
router.post('/apply-to-payment', checkRole(['admin', 'secretary']), discountController.applyDiscountsToPayment);
router.get('/stats', checkRole(['admin', 'secretary', 'comptable']), discountController.getDiscountStats);

module.exports = router;