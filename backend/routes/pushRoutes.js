const express = require('express');
const router = express.Router();
const pushController = require('../controllers/pushController');
const { verifyToken } = require('../middleware/authMiddleware');

// Routes pour les notifications push
router.post('/subscribe', verifyToken, pushController.subscribe);
router.post('/unsubscribe', verifyToken, pushController.unsubscribe);
router.post('/send', verifyToken, pushController.sendNotification);

module.exports = router;