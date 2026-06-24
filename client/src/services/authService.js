import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { auth as firebaseAuth } from '../firebase';
import api from './api';

/**
 * Smart Auth Service (Firebase-only)
 * 1. Tries to create a new user.
 * 2. If email exists, automatically tries to log in.
 * 3. Syncs with backend to ensure MongoDB record exists.
 */
export const handleAuth = async (email, password, name = null, role = 'student') => {
  let user;
  let isNewUser = false;

  try {
    // Try to Signup first
    const userCredential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
    user = userCredential.user;
    isNewUser = true;
    
    if (name) {
      await updateProfile(user, { displayName: name });
    }
  } catch (error) {
    // If user already exists, try to Login
    if (error.code === 'auth/email-already-in-use') {
      console.log('Account exists, attempting auto-login...');
      try {
        const userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password);
        user = userCredential.user;
      } catch (loginError) {
        if (loginError.code === 'auth/wrong-password' || loginError.code === 'auth/invalid-credential') {
          throw new Error('Incorrect email or password for this account.');
        }
        throw new Error(loginError.message || 'Login failed. Please try again.');
      }
    } else if (error.code === 'auth/invalid-credential') {
      throw new Error('Invalid email or password.');
    } else {
      throw new Error(error.message || 'Authentication failed.');
    }
  }

  // Get Firebase ID Token
  const firebaseToken = await user.getIdToken();

  // Store Firebase token in localStorage (used for all API calls)
  localStorage.setItem('token', firebaseToken);

  // Sync with backend to ensure MongoDB record exists
  try {
    const res = await api.post('/auth/sync-user', { role }, {
      headers: {
        'Authorization': `Bearer ${firebaseToken}`
      }
    });

    // Store MongoDB role and name
    localStorage.setItem('role', res.data.user.role);
    localStorage.setItem('userName', res.data.user.name);
    localStorage.setItem('userEmail', res.data.user.email);

    return {
      user: res.data.user,
      token: firebaseToken,
      isNewUser,
      message: isNewUser ? 'Account created successfully!' : 'Welcome back! Logging you in...'
    };
  } catch (backendError) {
    console.error('Backend Sync Error Details:', {
      status: backendError.response?.status,
      data: backendError.response?.data,
      message: backendError.message,
      code: backendError.code
    });

    let errorMsg = 'Authenticated with Firebase but failed to sync user profile. Check if backend is running.';
    
    if (backendError.code === 'ERR_NETWORK') {
      errorMsg = 'Cannot connect to backend server. Please ensure the backend server is running on port 5000.';
    } else if (backendError.code === 'ECONNABORTED') {
      errorMsg = 'Backend request timed out. This usually means the backend is running but cannot connect to MongoDB. Please check if MongoDB is running locally.';
    } else {
      errorMsg = backendError.response?.data?.msg || 
                 backendError.response?.data?.error || 
                 errorMsg;
    }
    
    throw new Error(errorMsg);
  }
};
