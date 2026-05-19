const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const commuteRoutes = require('./routes/commuteRoutes');
const mapRoutes = require('./routes/mapRoutes');
const carpoolRoutes = require('./routes/carpoolRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/ecocommute')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api', authRoutes);
app.use('/api', commuteRoutes);
app.use('/api', mapRoutes);
app.use('/api', carpoolRoutes);
app.use('/api', dashboardRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
