const express = require('express');
const cors = require('cors');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors({
    origin: 'http://localhost:3000',     
    methods: ['GET', 'POST', 'PUT', 'DELETE'],  
    allowedHeaders: ['Content-Type'],    
}));


app.use(express.json());

// Student API routes
app.use('/api/students', studentRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ success: true, message: 'Student API running' });
});

// Global error handler
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
