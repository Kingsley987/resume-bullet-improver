import { validateBulletPoint } from '../../shared/validation.js';

/**
 * Middleware to validate bullet point improvement requests
 */
export function validateRequest(req, res, next) {
    const { bulletPoint } = req.body;
    
    if (!bulletPoint) {
        return res.status(400).json({
            success: false,
            error: 'Bullet point is required'
        });
    }
    
    const validation = validateBulletPoint(bulletPoint);
    
    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            error: validation.error
        });
    }
    
    // Attach sanitized input to request
    req.sanitizedBulletPoint = validation.sanitized;
    next();
}
