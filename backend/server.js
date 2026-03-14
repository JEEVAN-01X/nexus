const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/notes', require('./routes/noteRoutes'));
app.use('/api/doubts', require('./routes/doubtRoutes'));
app.use('/api/feed', require('./routes/feedRoutes'));

app.get('/', (req, res) => res.json({ message: 'Nexus API is running' }));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Nexus server on port ${PORT}`));
