const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (server-to-server, Postman, etc.)
    if (!origin) return callback(null, true);
    const allowed = [
      /^http:\/\/localhost:\d+$/,          // local dev
      /^https:\/\/.*\.vercel\.app$/,        // any Vercel deployment
    ];
    if (allowed.some((pattern) => pattern.test(origin))) {
      callback(null, true);
    } else {
      callback(new Error('CORS: origin not allowed'));
    }
  },
  credentials: true,
}));
app.use(helmet());
app.use(morgan('dev'));

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err));

// Models
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const VisitorSchema = new mongoose.Schema({
  ip: String,
  country: String,
  userAgent: String,
  path: String,
  timestamp: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', ContactSchema);
const Visitor = mongoose.model('Visitor', VisitorSchema);

// Routes
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(201).json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to send message' });
  }
});

app.post('/api/track', async (req, res) => {
  try {
    const { path, userAgent } = req.body;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const newVisitor = new Visitor({ ip, path, userAgent });
    await newVisitor.save();
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Tracking error:', error);
    res.status(200).json({ success: false }); // Silently fail for tracking
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const visitorCount = await Visitor.countDocuments();
    const contactCount = await Contact.countDocuments();
    res.json({ visitors: visitorCount, messages: contactCount });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Local dev: start the server normally
// On Vercel: export the app as a serverless handler
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
