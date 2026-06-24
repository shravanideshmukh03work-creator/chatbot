const { db } = require('../config/firebaseAdmin');

/**
 * Sync User with Firestore
 * This endpoint is called after a successful Firebase login on the frontend.
 * It ensures a corresponding user exists in Firestore and returns user profile data.
 * 
 * Middleware: firebaseAuth (extracts and verifies Firebase token)
 */
exports.syncUser = async (req, res) => {
  // firebaseAuth middleware already verifies the token and puts it in req.user
  const { email, name, picture, firebaseUid } = req.user;

  try {
    if (!db) {
       throw new Error('Firestore is not initialized');
    }

    // Check if user exists in Firestore
    const userRef = db.collection('users').doc(firebaseUid);
    const doc = await userRef.get();
    let userData;

    if (!doc.exists) {
      console.log('Creating new Firestore user record for:', email);
      userData = {
        name: name || email.split('@')[0],
        email,
        role: req.body.role || 'student', // Use role from request body if provided
        createdAt: new Date().toISOString()
      };
      await userRef.set(userData);
      console.log('Created User ID:', firebaseUid);
    } else {
      console.log('Existing Firestore user found:', firebaseUid);
      userData = doc.data();
      // Optional: Update role if it's explicitly passed (and if we want to allow role changes)
      if (req.body.role && userData.role !== req.body.role) {
        userData.role = req.body.role;
        await userRef.update({ role: req.body.role });
      }
    }

    res.json({ 
      user: { 
        id: firebaseUid, 
        name: userData.name, 
        email: userData.email, 
        role: userData.role,
        picture 
      } 
    });

  } catch (error) {
    console.error('Firebase Auth Sync Error - Step: User find or save');
    console.error('Error Details:', error.message);
    res.status(500).json({ msg: 'Server error while syncing user profile', error: error.message });
  }
};
