const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const { auth } = require('../middleware/auth');

// Toutes les routes nécessitent une authentification
router.use(auth);

// Routes pour les salles
router.get('/', roomController.getAllRooms);
router.get('/:id', roomController.getRoomById);
router.post('/', roomController.createRoom);
router.put('/:id', roomController.updateRoom);
router.delete('/:id', roomController.deleteRoom);

// Route pour vérifier la disponibilité d'une salle
router.get('/:id/availability', roomController.checkRoomAvailability);

module.exports = router;