const College = require('../models/College');
const firebaseService = require('../services/firebaseService');

/**
 * @route   POST /api/wishlist/:id
 * @desc    Toggle college in Firestore wishlist
 */
exports.toggleWishlist = async (req, res) => {
  try {
    const userId = req.user.firebaseUid || req.user.id;
    const collegeId = req.params.id;

    // Fetch full college data from MongoDB to store a snapshot in Firestore
    const college = await College.findById(collegeId);
    if (!college) return res.status(404).json({ msg: 'College not found in MongoDB' });

    // Check if already in Firestore wishlist
    const wishlist = await firebaseService.getWishlist(userId);
    const exists = wishlist.find(item => item.collegeId === collegeId);

    if (exists) {
      await firebaseService.removeWishlist(userId, collegeId);
      res.json({ msg: 'Removed from wishlist', action: 'removed' });
    } else {
      await firebaseService.saveWishlist(userId, college);
      res.json({ msg: 'Added to wishlist', action: 'added' });
    }
  } catch (error) {
    console.error('Wishlist Toggle Error:', error);
    res.status(500).json({ msg: 'Server Error while syncing wishlist to Firestore' });
  }
};

/**
 * @route   GET /api/wishlist
 * @desc    Get user wishlist from Firestore
 */
exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user.firebaseUid || req.user.id;
    const wishlist = await firebaseService.getWishlist(userId);
    res.json(wishlist);
  } catch (error) {
    console.error('Wishlist Fetch Error:', error);
    res.status(500).json({ msg: 'Server Error while fetching Firestore wishlist' });
  }
};

/**
 * @route   DELETE /api/wishlist/:id
 * @desc    Explicitly remove from Firestore wishlist
 */
exports.removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user.firebaseUid || req.user.id;
    const collegeId = req.params.id;
    await firebaseService.removeWishlist(userId, collegeId);
    res.json({ msg: 'Removed from wishlist' });
  } catch (error) {
    res.status(500).json({ msg: 'Server Error' });
  }
};
