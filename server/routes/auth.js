const express = require('express');
const router = express.Router();
const { syncUser } = require('../controllers/authController');
const firebaseAuth = require('../middleware/firebaseAuth');

// Sync user record (called after Firebase login/signup on frontend)
router.post('/sync-user', firebaseAuth, syncUser);

module.exports = router;
