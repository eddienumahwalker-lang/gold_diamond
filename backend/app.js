const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

const app = express();

// Middleware
app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Existing generator routes
app.use('/', indexRouter);
app.use('/users', usersRouter);

// Trade inquiries store (in-memory for local testing)
const inquiries = [];

// POST /api/inquiries — receives form submissions from App.jsx
app.post('/api/inquiries', (req, res) => {
  const { name, commodity, message } = req.body;

  if (!name || !commodity || !message) {
    return res.status(400).json({ error: 'Name, email/commodity, and message are required.' });
  }

  const newInquiry = {
    id: Date.now(),
    name: name.trim(),
    commodity: commodity.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  inquiries.push(newInquiry);
  console.log('New trade inquiry received:', newInquiry);

  return res.status(201).json({
    message: 'Inquiry received successfully.',
    inquiry: newInquiry
  });
});

// GET /api/inquiries — view submitted inquiries
app.get('/api/inquiries', (req, res) => {
  return res.json({ count: inquiries.length, inquiries });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

module.exports = app;