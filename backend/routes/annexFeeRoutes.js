const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
    getAnnexFeeTypes,
    createAnnexFeeType,
    updateAnnexFeeType,
    deleteAnnexFeeType,
    getAnnexFeePayments,
    createAnnexFeePayment,
    updateAnnexFeePayment,
    deleteAnnexFeePayment,
    getPaymentStatistics,
    getStudentPayments,
    getStudentInstallmentPayments,
    getFeeTypeLevelAmounts,
    updateFeeTypeLevelAmounts,
    getLevels
} = require('../controllers/annexFeeController');

// Routes pour les types de frais annexes
router.get('/fee-types', auth, getAnnexFeeTypes);
router.post('/fee-types', auth, createAnnexFeeType);
router.put('/fee-types/:id', auth, updateAnnexFeeType);
router.delete('/fee-types/:id', auth, deleteAnnexFeeType);

// Routes pour les paiements de frais annexes
router.get('/payments', auth, getAnnexFeePayments);
router.post('/payments', auth, createAnnexFeePayment);
router.put('/payments/:id', auth, updateAnnexFeePayment);
router.delete('/payments/:id', auth, deleteAnnexFeePayment);

// Routes pour les statistiques
router.get('/statistics', auth, getPaymentStatistics);

// Routes pour les paiements d'un étudiant spécifique
router.get('/students/:studentId/payments', auth, getStudentPayments);

// Route pour les paiements par tranches d'un étudiant pour un type de frais
router.get('/students/:studentId/fee-types/:feeTypeId/installments', auth, getStudentInstallmentPayments);

// Routes pour les montants par niveau
router.get('/fee-types/:feeTypeId/level-amounts', auth, getFeeTypeLevelAmounts);
router.put('/fee-types/:feeTypeId/level-amounts', auth, updateFeeTypeLevelAmounts);

// Route pour récupérer tous les niveaux
router.get('/levels', auth, getLevels);

module.exports = router;