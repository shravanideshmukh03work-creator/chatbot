const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Verify if the API key is loaded
if (process.env.OPENROUTER_API_KEY) {
  console.log('OPENROUTER_API_KEY loaded successfully.');
} else {
  console.error('ERROR: OPENROUTER_API_KEY not found in .env file.');
}

const app = express();
const multer = require('multer');

// Configure Multer for Firebase Uploads (using memory storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Middleware
app.use(cors()); // Move cors to the top
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString()
  });
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Firebase Storage Upload Endpoint (Optional/Extra)
const firebaseService = require('./services/firebaseService');
app.post('/api/upload-firebase', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
  try {
    const fileUrl = await firebaseService.uploadToStorage(req.file);
    res.json({ fileUrl });
  } catch (error) {
    res.status(500).json({ msg: 'Firebase Upload Error', error: error.message });
  }
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/colleges', require('./routes/colleges'));
app.use('/api/notifications', require('./routes/notifications'));

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err.stack);
  res.status(500).json({ msg: 'Something went wrong on the server', error: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => console.log(`Server started on port ${PORT}`));