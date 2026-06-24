const { db, messaging, storage } = require('../config/firebaseAdmin');

/**
 * Service to handle Firebase interactions: Firestore, FCM, and Storage
 */
const firebaseService = {
  
  /**
   * Firestore: Log chatbot interactions
   */
  saveChat: async (userId, message, response) => {
    if (!db) return;
    try {
      await db.collection('chats').add({
        userId,
        message,
        response,
        timestamp: new Date()
      });
      console.log('Chat interaction logged to Firestore');
    } catch (error) {
      console.error('Firestore Chat Log Error:', error);
    }
  },

  /**
   * Firestore: Save college to wishlist
   */
  saveWishlist: async (userId, college) => {
    if (!db) return;
    try {
      const wishlistRef = db.collection('wishlist');
      // Check if already exists to avoid duplicates
      const snapshot = await wishlistRef
        .where('userId', '==', userId)
        .where('collegeId', '==', college._id.toString())
        .get();

      if (snapshot.empty) {
        await wishlistRef.add({
          userId,
          collegeId: college._id.toString(),
          collegeName: college.name,
          savedAt: new Date(),
          // Optional: Store minimal college data for faster display
          location: college.location,
          fees: college.fees,
          placement: college.placement
        });
        console.log('College added to Firestore wishlist');
      }
    } catch (error) {
      console.error('Firestore Wishlist Save Error:', error);
      throw error;
    }
  },

  /**
   * Firestore: Get user wishlist
   */
  getWishlist: async (userId) => {
    if (!db) return [];
    try {
      const snapshot = await db.collection('wishlist')
        .where('userId', '==', userId)
        .orderBy('savedAt', 'desc')
        .get();
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Firestore Wishlist Fetch Error:', error);
      return [];
    }
  },

  /**
   * Firestore: Remove from wishlist
   */
  removeWishlist: async (userId, collegeId) => {
    if (!db) return;
    try {
      const snapshot = await db.collection('wishlist')
        .where('userId', '==', userId)
        .where('collegeId', '==', collegeId)
        .get();
      
      const batch = db.batch();
      snapshot.docs.forEach(doc => batch.delete(doc.ref));
      await batch.commit();
      console.log('College removed from Firestore wishlist');
    } catch (error) {
      console.error('Firestore Wishlist Remove Error:', error);
      throw error;
    }
  },

  /**
   * Firestore: Save notification
   */
  saveNotification: async (userId, title, message) => {
    if (!db) return;
    try {
      await db.collection('notifications').add({
        userId,
        title,
        message,
        read: false,
        timestamp: new Date()
      });
      console.log('Notification saved to Firestore');
    } catch (error) {
      console.error('Firestore Notification Save Error:', error);
    }
  },

  /**
   * Firestore: Save user preferences
   */
  savePreferences: async (userId, preferences) => {
    if (!db) return;
    try {
      await db.collection('preferences').doc(userId).set({
        ...preferences,
        updatedAt: new Date()
      }, { merge: true });
      console.log('User preferences updated in Firestore');
    } catch (error) {
      console.error('Firestore Preferences Save Error:', error);
      throw error;
    }
  },

  /**
   * FCM: Send data/notification messages
   */
  sendNotification: async (topic, title, body, data = {}) => {
    if (!messaging) return;
    try {
      const message = {
        notification: { title, body },
        data: data,
        topic: topic
      };
      const response = await messaging.send(message);
      console.log('Successfully sent message:', response);
      return response;
    } catch (error) {
      console.error('FCM Error:', error);
      throw error;
    }
  }
};

module.exports = firebaseService;
