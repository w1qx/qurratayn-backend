import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import contentRoutes from './routes/content';
import governanceRoutes from './routes/governance';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Temporarily allow all origins (Disabled CORS restrictions)
app.use(cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Serve uploaded files statically
app.use('/files/governance', express.static(path.join(__dirname, '../uploads/governance')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/governance', governanceRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 API Documentation:`);
    console.log(`   - GET  /api/content       - Get all content`);
    console.log(`   - GET  /api/content/:section - Get section content`);
    console.log(`   - PUT  /api/content/:section - Update section (auth required)`);
    console.log(`   - POST /api/auth/login    - Admin login`);
    console.log(`   - GET  /api/auth/verify   - Verify token`);
});

export default app;
