import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { rateLimiter } from './middleware/rateLimiter.js';
import { validateRequest } from './middleware/validateRequest.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Trust proxy for rate limiting (if behind a proxy)
app.set('trust proxy', true);

// Security headers
app.use((req, res, next) => {
    // Content Security Policy
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'"
    );
    
    // Prevent clickjacking
    res.setHeader('X-Frame-Options', 'DENY');
    
    // Prevent MIME type sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // Enable XSS protection
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    next();
});

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// API endpoint for bullet point improvement
// NOTE: No data is persisted to databases or files - all processing is ephemeral
app.post('/api/improve', rateLimiter, validateRequest, async (req, res) => {
    try {
        const { jobRole } = req.body;
        const bulletPoint = req.sanitizedBulletPoint;
        
        // Import AI service dynamically
        const { improveBulletPoint } = await import('./services/aiService.js');
        
        // Call AI service (no data is stored)
        const result = await improveBulletPoint(bulletPoint, jobRole);
        
        if (!result.success) {
            return res.status(500).json(result);
        }
        
        // Return result without storing any data
        res.json(result);
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            success: false,
            error: 'Unable to process request. Please try again'
        });
    }
});

// HTTPS enforcement in production
if (process.env.NODE_ENV === 'production') {
    app.use((req, res, next) => {
        if (req.header('x-forwarded-proto') !== 'https') {
            res.redirect(`https://${req.header('host')}${req.url}`);
        } else {
            next();
        }
    });
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
    // Check if Gemini API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
        console.warn('\n⚠️  WARNING: Gemini API key is not configured!');
        console.warn('Please set GEMINI_API_KEY in your .env file');
        console.warn('Get your API key from: https://makersuite.google.com/app/apikey');
        console.warn('The application will not work without a valid API key.\n');
    }
});
