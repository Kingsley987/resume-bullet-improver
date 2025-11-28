/**
 * Validation utilities for resume bullet point input
 */

const MAX_CHARACTERS = 500;

/**
 * Check if input is empty or only whitespace
 */
export function isEmpty(text) {
    return !text || text.trim().length === 0;
}

/**
 * Check if input exceeds character limit
 */
export function exceedsLimit(text) {
    return text && text.length > MAX_CHARACTERS;
}

/**
 * Detect if input contains multiple bullet points
 * Checks for multiple line breaks or bullet point markers
 */
export function hasMultipleBulletPoints(text) {
    if (!text) return false;
    
    // Check for multiple line breaks (more than one newline)
    const lineBreaks = (text.match(/\n/g) || []).length;
    if (lineBreaks > 0) return true;
    
    // Check for bullet point markers at the start or after whitespace
    const bulletMarkers = /(?:^|\s)[•\-\*]\s/g;
    const matches = text.match(bulletMarkers);
    if (matches && matches.length > 1) return true;
    
    return false;
}

/**
 * Sanitize input to remove potentially harmful characters
 */
export function sanitizeInput(text) {
    if (!text) return '';
    
    // Remove script tags and their content first
    let sanitized = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    
    // Remove all HTML tags
    sanitized = sanitized.replace(/<[^>]*>/g, '');
    
    // Trim whitespace
    sanitized = sanitized.trim();
    
    return sanitized;
}

/**
 * Validate bullet point input and return error message if invalid
 */
export function validateBulletPoint(text) {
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
