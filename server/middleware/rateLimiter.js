/**
 * Simple in-memory rate limiter
 * Limits requests per IP address
 */

const requestCounts = new Map();
const RATE_LIMIT = 10; // requests per minute
const WINDOW_MS = 60 * 1000; // 1 minute

export function rateLimiter(req, res, next) {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    
    if (!requestCounts.has(ip)) {
        requestCounts.set(ip, { count: 1, resetTime: now + WINDOW_MS });
        return next();
    }
    
    const record = requestCounts.get(ip);
    
    // Reset if window has passed
    if (now > record.resetTime) {
        record.count = 1;
        record.resetTime = now + WINDOW_MS;
        return next();
    }
    
    // Check if limit exceeded
    if (record.count >= RATE_LIMIT) {
        const retryAfter = Math.ceil((record.resetTime - now) / 1000);
        res.set('Retry-After', retryAfter);
        return res.status(429).json({
            success: false,
            error: 'Too many requests. Please wait a moment and try again'
        });
    }
    
    // Increment count
    record.count++;
    next();
}

// Cleanup old entries periodically
setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of requestCounts.entries()) {
        if (now > record.resetTime) {
            requestCounts.delete(ip);
        }
    }
}, WINDOW_MS);
