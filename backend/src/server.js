const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');

connectDB();

const app = express();
app.use(cors({ origin: 'http://localhost:3000', credentials: true}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok'}));
app.use('/api/auth', authRoutes);

const port  = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
