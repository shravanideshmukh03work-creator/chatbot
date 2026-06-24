const express = require('express');
const router = express.Router();
const firebaseAuth = require('../middleware/firebaseAuth');
const { createModule, getModules, deleteModule } = require('../controllers/adminController');
const { sendFCM } = require('../controllers/notificationController');

router.post('/', firebaseAuth, createModule);
router.get('/', getModules);
router.delete('/:id', firebaseAuth, deleteModule);

// Notification Route (can be manual or triggered via admin actions)
router.post('/send-notification', firebaseAuth, sendFCM);

module.exports = router;