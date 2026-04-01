const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { auth, checkRole } = require('../middleware/auth');

// Routes pour les paiements
router.get('/', auth, paymentController.getAllPayments);
router.get('/all', auth, paymentController.getAllPaymentsForStats);
router.get('/summary', auth, paymentController.getPaymentsSummary);
router.get('/:id', auth, paymentController.getPaymentById);
router.post('/', auth, paymentController.createPayment);
router.post('/installment', auth, paymentController.createInstallmentPayment);
router.put('/:id/status', auth, paymentController.updatePaymentStatus);

// Routes pour les rapports et statistiques
router.get('/student/:studentId', auth, paymentController.getStudentPayments);
router.get('/by-user/:userId', auth, paymentController.getPaymentsByUser);
router.get('/stats/completed', auth, paymentController.getPaymentStats);
router.get('/pending', auth, paymentController.getPendingPayments);
router.get('/:id/receipt', auth, paymentController.generateReceipt);

// Vérification du statut d'un paiement Monnaie Fusion
router.get('/fusion-status/:token', paymentController.checkFusionStatus);

// Webhook pour notifications Monnaie Fusion
router.post('/fusion-webhook', paymentController.fusionWebhook);
router.post('/fusion-init', auth, paymentController.fusionInit);

// Route pour l'historique des reçus d'un élève
router.get('/student/:studentId/receipt-history', auth, paymentController.getStudentReceiptHistory);

module.exports = router;