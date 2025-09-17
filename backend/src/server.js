const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const musicRoutes = require('./routes/musicRoutes');
const { checkAPIKeys } = require('./utils/apiChecker');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Basic setup only
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/music', musicRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'FocusAI Backend is running' });
});

app.listen(PORT, () => {
  console.log(`🎵 FocusAI Backend running on port ${PORT}`);
  checkAPIKeys();
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Port ${PORT} is busy`);
    console.log('Please stop other processes or change PORT in .env');
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});