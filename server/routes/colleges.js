const express = require('express');
const router = express.Router();
const firebaseAuth = require('../middleware/firebaseAuth');
const { searchColleges, getCollegeById, compareColleges, addCollege } = require('../controllers/collegeController');
const { toggleWishlist, getWishlist } = require('../controllers/wishlistController');

// @route   GET /api/colleges/search
router.get('/search', searchColleges);

// @route   GET /api/colleges/wishlist
router.get('/wishlist', firebaseAuth, getWishlist);

// @route   POST /api/colleges/wishlist/:id
router.post('/wishlist/:id', firebaseAuth, toggleWishlist);

// @route   GET /api/colleges/:id
router.get('/:id', getCollegeById);

// @route   POST /api/colleges/compare
router.post('/compare', compareColleges);

// @route   POST /api/colleges/admin/add
// @desc    Admin only (auth required)
router.post('/admin/add', firebaseAuth, addCollege);

module.exports = router;
