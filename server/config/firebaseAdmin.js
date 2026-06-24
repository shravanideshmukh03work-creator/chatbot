const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

/**
 * Initialize Firebase Admin SDK
 * 
 * Note: To use this in production, download your Firebase Service Account JSON 
 * and set the FIREBASE_SERVICE_ACCOUNT_PATH in your .env or provide 
 * the individual fields as environment variables.
 */

try {
  // Option 1: Using a service account JSON file path from .env
  if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
    const serviceAccountPath = path.isAbsolute(process.env.FIREBASE_SERVICE_ACCOUNT_PATH) 
      ? process.env.FIREBASE_SERVICE_ACCOUNT_PATH 
      : path.join(__dirname, '..', process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
    
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET // e.g., project-id.appspot.com
    });
    console.log(`Firebase Admin initialized via Service Account File: ${serviceAccountPath}`);
  } 
  // Option 2: Using individual environment variables (best for CI/CD like Heroku/Vercel)
  else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET
    });
    console.log('Firebase Admin initialized via Environment Variables');
  } else {
    console.warn('Firebase Admin credentials not found. Firebase features will be disabled.');
  }
} catch (error) {
  console.error('Firebase Admin initialization error:', error);
}

const appsExist = admin.apps.length > 0;
const db = appsExist ? admin.firestore() : null;
const auth = appsExist ? admin.auth() : null;
const messaging = appsExist ? admin.messaging() : null;
const storage = appsExist ? admin.storage() : null;

if (!appsExist) {
  console.error('CRITICAL: Firebase Admin failed to initialize. admin.apps.length is 0.');
} else {
  console.log('Firebase Admin initialized successfully.');
}

module.exports = { admin, db, auth, messaging, storage };
