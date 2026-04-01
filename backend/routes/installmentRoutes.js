const express = require('express');
const router = express.Router();
const installmentController = require('../controllers/installmentController');
const { auth, checkRole } = require('../middleware/auth');

// Routes protégées par authentification
router.use(auth);

// Routes pour la gestion des versements
// Créer les versements par défaut pour une classe
router.post('/create-default', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.createDefaultInstallments);

// Obtenir les versements d'une classe
router.get('/class/:class_id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome']), installmentController.getClassInstallments);

// Obtenir les versements d'un étudiant
router.get('/student/:student_id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome', 'parent']), installmentController.getStudentInstallments);

// Effectuer un paiement de versement
router.post('/payment', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general', 'comptable']), installmentController.makeInstallmentPayment);

// Obtenir l'historique des paiements d'un versement
router.get('/payment-history/:installment_id/:student_id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome', 'parent']), installmentController.getInstallmentPaymentHistory);

// Obtenir le résumé des versements d'un étudiant
router.get('/summary/:student_id', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable', 'éducateur', 'censeur', 'proviseur', 'principal', 'econome', 'parent']), installmentController.getStudentInstallmentSummary);

// Envoyer des rappels de paiement
router.post('/send-reminders', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.sendPaymentReminders);

// Mettre à jour un versement
router.put('/:installment_id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.updateInstallment);

// Supprimer un versement
router.delete('/:installment_id', checkRole(['admin', 'directeur_general']), installmentController.deleteInstallment);

// Obtenir les modalités de paiement d'une classe avec les paiements des étudiants
router.get('/class/:class_id/payment-modalities', checkRole(['admin', 'secretary', 'teacher', 'directeur_etudes', 'directeur_general', 'comptable']), installmentController.getClassPaymentModalities);

// Effectuer un paiement de versement avec report automatique
router.post('/payment-with-carryover', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general', 'comptable']), installmentController.makeInstallmentPaymentWithCarryOver);

// Recalculer les pourcentages des versements d'une classe
router.post('/class/:class_id/:payment_type/recalculate-percentages', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.recalculateInstallmentPercentages);

// Corriger les paiements existants avec report automatique du surplus
router.post('/fix-surplus/:student_id/:school_year?', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.fixExistingPaymentsWithSurplus);

// Envoyer des relances pour un versement spécifique
router.post('/class/:class_id/installment/:installment_id/send-reminders', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.sendInstallmentReminders);

// Corriger automatiquement tous les paiements avec surplus
router.post('/fix-all-surplus', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.fixAllSurplusPayments);

// Route pour corriger l'affichage des paiements
router.post('/fix-payment-display', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.fixPaymentDisplay);

// Envoyer des relances pour un niveau entier
router.post('/level/:level/send-reminders', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.sendLevelReminders);

// Envoyer des relances pour toute l'école
router.post('/school/send-reminders', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.sendSchoolReminders);

// Corriger automatiquement les versements incorrects
router.post('/fix-incorrect-installments', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), installmentController.fixIncorrectInstallments);

module.exports = router;