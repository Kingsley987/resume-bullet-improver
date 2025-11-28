/**
 * Client-side validation utilities for resume bullet point input
 */

const MAX_CHARACTERS = 500;

/**
 * Check if input is empty or only whitespace
 */
function isEmpty(text) {
    return !text || text.trim().length === 0;
}

/**
 * Check if input exceeds character limit
 */
function exceedsLimit(text) {
    return text && text.length > MAX_CHARACTERS;
}

/**
 * Detect if input contains multiple bullet points
 */
function hasMultipleBulletPoints(text) {
    if (!text) return false;
    
    const lineBreaks = (text.match(/\n/g) || []).length;
    if (lineBreaks > 0) return true;
    
    const bulletMarkers = /(?:^|\s)[•\-\*]\s/g;
    const matches = text.match(bulletMarkers);
    if (matches && matches.length > 1) return true;
    
    return false;
}

/**
 * Sanitize input to remove potentially harmful characters
 */
function sanitizeInput(text) {
    if (!text) return '';
    
    let sanitized = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    sanitized = sanitized.replace(/<[^>]*>/g, '');
    sanitized = sanitized.trim();
    
    return sanitized;
}

/**
 * Validate bullet point input and return error message if invalid
 */
function validateBulletPoint(text) {
    const sanitized = sanitizeInput(text);
    
    if (isEmpty(sanitized)) {
        return { valid: false, error: 'Please enter a bullet point to improve' };
    }
    
    if (exceedsLimit(sanitized)) {
        return { valid: false, error: 'Bullet point exceeds 500 character limit' };
    }
    
    if (hasMultipleBulletPoints(sanitized)) {
        return { valid: false, error: 'Please enter only one bullet point at a time' };
    }
    
    return { valid: true, sanitized };
}
