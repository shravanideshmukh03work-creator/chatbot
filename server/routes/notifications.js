const express = require('express');
const router = express.Router();
const firebaseAuth = require('../middleware/firebaseAuth');
const { getNotifications, markAsRead } = require('../controllers/notificationController');

// @route   GET /api/notifications
router.get('/', firebaseAuth, getNotifications);

// @route   PUT /api/notifications/:id
router.put('/:id', firebaseAuth, markAsRead);

module.exports = router;
