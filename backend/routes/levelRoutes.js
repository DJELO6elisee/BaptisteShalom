const express = require('express');
const router = express.Router();
const levelController = require('../controllers/levelController');
const { auth, checkRole } = require('../middleware/auth');

// Appliquer l'authentification à toutes les routes
router.use(auth);

// Routes pour les niveaux
router.get('/', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), levelController.getAllLevels);
router.post('/', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.createLevel);
router.get('/:id', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), levelController.getLevelById);
router.get('/:id/classes', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general', 'éducateur']), levelController.getLevelClasses);
router.put('/:id', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.updateLevel);
router.delete('/:id', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.deleteLevel);

// Routes pour les versements de niveau
router.get('/:level_id/installments', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), levelController.getLevelInstallments);
router.post('/:level_id/installments', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.createLevelInstallment);
router.delete('/:level_id/installments/:installment_id', checkRole(['admin', 'directeur_general']), levelController.deleteLevelInstallment);
router.post('/installments', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.createDefaultLevelInstallments);
router.put('/installments/:installment_id', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.updateLevelInstallment);
router.delete('/installments/:installment_id', checkRole(['admin', 'directeur_general']), levelController.deleteLevelInstallment);

// Routes pour les modalités de paiement
router.get('/:level_id/payment-modalities', checkRole(['admin', 'secretary', 'directeur_etudes', 'directeur_general']), levelController.getDefaultPaymentModalitiesForLevel);
router.post('/:level_id/:payment_type/recalculate-percentages', checkRole(['admin', 'directeur_etudes', 'directeur_general']), levelController.recalculateLevelInstallmentPercentages);

module.exports = router;