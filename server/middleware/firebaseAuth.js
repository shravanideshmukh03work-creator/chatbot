const { auth, db } = require('../config/firebaseAdmin');

/**
 * Firebase-only Authentication Middleware
 * 1. Extracts token from 'Authorization: Bearer <token>'
 * 2. Verifies token with Firebase Admin SDK
 * 3. Attaches decoded user to req.user and optionally links to Firestore user
 */
module.exports = async function(req, res, next) {
  const authHeader = req.header('Authorization');
  console.log(`Auth Header received: ${authHeader ? 'Yes' : 'No'}`);
  const firebaseToken = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!firebaseToken) {
    console.log('No Bearer token found in header');
    return res.status(401).json({ msg: 'No token provided, authorization denied' });
  }

  if (!auth) {
    console.error('Firebase Admin not initialized');
    return res.status(500).json({ msg: 'Server authentication configuration error' });
  }

  try {
    console.log('Verifying Firebase Token...');
    const decodedToken = await auth.verifyIdToken(firebaseToken);
    console.log(`Successfully verified token for: ${decodedToken.email}`);
    
    const { email, uid, name, picture } = decodedToken;

    // Attach base Firebase info to request
    req.user = {
      firebaseUid: uid,
      email: email,
      name: name,
      picture: picture
    };
    
    // This allows existing logic to still work using req.user.id or req.user.role
    try {
      if (db) {
        const userRef = db.collection('users').doc(uid);
        const doc = await userRef.get();
        if (doc.exists) {
          const userData = doc.data();
          req.user.id = uid;
          req.user.role = userData.role;
        } else {
          // If not in Firestore, default to student role
          req.user.role = 'student';
        }
      } else {
        req.user.role = 'student';
      }
    } catch (dbError) {
      console.warn('Firestore user lookup failed during auth:', dbError.message);
    }

    return next();
  } catch (error) {
    console.error('Firebase Token Verification Error:', error.message);
    return res.status(401).json({ msg: 'Invalid or expired authentication token' });
  }
};
