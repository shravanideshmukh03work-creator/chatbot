const Module = require('../models/Module');
const firebaseService = require('../services/firebaseService');

exports.createModule = async (req, res) => {
  try {
    const newModule = new Module(req.body);
    const module = await newModule.save();

    // FIREBASE: Log Admin Action to Firestore
    if (req.user && req.user.id) {
      firebaseService.logAdminUpdate(req.user.id, 'CREATE_MODULE', { type: module.type, title: module.title });
    }

    // FIREBASE: Send FCM Notification
    try {
      await firebaseService.sendNotification(
        'college_updates', 
        'New Module Updated', 
        `New ${module.type} information: ${module.title} is now available.`
      );
    } catch (fcmError) {
      console.error('FCM Notification error on createModule:', fcmError.message);
    }

    res.json(module);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.getModules = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const modules = await Module.find(filter).sort({ createdAt: -1 });
    res.json(modules);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.deleteModule = async (req, res) => {
  try {
    await Module.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Module removed' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};