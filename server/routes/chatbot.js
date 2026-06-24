const express = require('express');
const router = express.Router();
const { chat } = require('../controllers/chatbotController');
const firebaseAuth = require('../middleware/firebaseAuth');

// Optional hybrid auth for chat logging
router.post('/', firebaseAuth, chat);

module.exports = router;