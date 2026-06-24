const firebaseService = require('../services/firebaseService');

/**
 * @route   POST /api/notifications
 * @desc    Save a new notification to Firestore
 */
exports.createNotification = async (req, res) => {
  const { title, message } = req.body;
  const userId = req.user.firebaseUid || req.user.id;

  try {
    await firebaseService.saveNotification(userId, title, message);
    res.json({ msg: 'Notification saved successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Server Error' });
  }
};

/**
 * @route   GET /api/notifications
 * @desc    Get all notifications from Firestore for the user
 */
exports.getNotifications = async (req, res) => {
  const userId = req.user.firebaseUid || req.user.id;
  const { db } = require('../config/firebaseAdmin');

  try {
    if (!db) return res.status(500).json({ msg: 'Firestore not initialized' });

    const snapshot = await db.collection('notifications')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .get();

    const notifications = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(notifications);
  } catch (error) {
    console.error('Fetch Notifications Error:', error);
    res.status(500).json({ msg: 'Server Error' });
  }
};

/**
 * @route   POST /api/notifications/send-fcm
 * @desc    Send FCM Notification (Admin only)
 */
exports.sendFCM = async (req, res) => {
  const { topic, title, body, data } = req.body;
  try {
    const response = await firebaseService.sendNotification(topic, title, body, data);
    res.json({ msg: 'FCM Notification sent', response });
  } catch (error) {
    res.status(500).json({ msg: 'FCM Error', error: error.message });
  }
};

/**
 * @route   PUT /api/notifications/:id
 * @desc    Mark a notification as read in Firestore
 */
exports.markAsRead = async (req, res) => {
  const { id } = req.params;
  const { db } = require('../config/firebaseAdmin');

  try {
    if (!db) return res.status(500).json({ msg: 'Firestore not initialized' });

    await db.collection('notifications').doc(id).update({ read: true });
    res.json({ msg: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ msg: 'Server Error' });
  }
};
