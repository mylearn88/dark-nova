const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const seedData = require('./seed');

const authRoutes = require('./routes/authRoutes');
const navRoutes = require('./routes/navRoutes');
const bookRoutes = require('./routes/bookRoutes');
const dailyTestRoutes = require('./routes/dailyTestRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/* =====================
   MIDDLEWARES (IMPORTANT)
===================== */

// CORS
app.use(cors());

// Security
app.use(helmet());

// 🔥 BODY PARSERS (THIS FIXES YOUR ISSUE)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiter
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', apiLimiter);

/* =====================
   ROUTES
===================== */

app.use('/api/auth', authRoutes);
app.use('/api/nav', navRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/daily-test', dailyTestRoutes);

// Root
app.get('/', (req, res) => {
    res.send('API is running...');
});

/* =====================
   SERVER START
===================== */

const startServer = async () => {
    try {
        mongoose.connection.once('open', () => {
            console.log('Database connected');
            seedData();
        });

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server start failed:', error);
        process.exit(1);
    }
};

startServer();
