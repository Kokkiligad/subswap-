const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();
const cors = require('cors');


const app = express();

// ✅ MUST COME FIRST
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// body parser
app.use(express.json());

// DEBUG middleware (keep this for now)
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url);
  next();
});



// IMPORT ROUTES ✅
const authRoutes = require('./routes/authRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');

app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/requests', require('./routes/requestRoutes'));



// USE ROUTES ✅
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)



);
