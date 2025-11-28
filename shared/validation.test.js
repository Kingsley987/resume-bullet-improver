import { describe, it, expect } from 'vitest';
import { isEmpty, exceedsLimit, hasMultipleBulletPoints, sanitizeInput, validateBulletPoint } from './validation.js';

describe('Validation Functions', () => {
    describe('isEmpty', () => {
        it('should return true for empty string', () => {
            expect(isEmpty('')).toBe(true);
        });

        it('should return true for whitespace only', () => {
            expect(isEmpty('   ')).toBe(true);
            expect(isEmpty('\n\t')).toBe(true);
        });

        it('should return false for valid text', () => {
            expect(isEmpty('Valid bullet point')).toBe(false);
        });
    });

    describe('exceedsLimit', () => {
        it('should return false for text within limit', () => {
            expect(exceedsLimit('Short text')).toBe(false);
        });

        it('should return true for text exceeding 500 characters', () => {
            const longText = 'a'.repeat(501);
            expect(exceedsLimit(longText)).toBe(true);
        });

        it('should return false for exactly 500 characters', () => {
            const exactText = 'a'.repeat(500);
            expect(exceedsLimit(exactText)).toBe(false);
        });
    });

    describe('hasMultipleBulletPoints', () => {
        it('should return false for single bullet point', () => {
            expect(hasMultipleBulletPoints('Single bullet point')).toBe(false);
        });

        it('should return true for text with line breaks', () => {
            expect(hasMultipleBulletPoints('First point\nSecond point')).toBe(true);
        });

        it('should return true for multiple bullet markers', () => {
            expect(hasMultipleBulletPoints('• First point • Second point')).toBe(true);
            expect(hasMultipleBulletPoints('- First point - Second point')).toBe(true);
        });

        it('should return false for single bullet marker', () => {
            expect(hasMultipleBulletPoints('• Single point')).toBe(false);
        });
    });

    describe('sanitizeInput', () => {
        it('should remove HTML tags', () => {
            expect(sanitizeInput('<b>Bold text</b>')).toBe('Bold text');
        });

        it('should remove script tags', () => {
            expect(sanitizeInput('Text<script>alert("xss")</script>')).toBe('Text');
        });

        it('should trim whitespace', () => {
            expect(sanitizeInput('  text  ')).toBe('text');
        });

        it('should handle normal text', () => {
            expect(sanitizeInput('Normal bullet point')).toBe('Normal bullet point');
        });
    });

    describe('validateBulletPoint', () => {
        it('should reject empty input', () => {
            const result = validateBulletPoint('');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('Please enter a bullet point to improve');
        });

        it('should reject input exceeding limit', () => {
            const longText = 'a'.repeat(501);
            const result = validateBulletPoint(longText);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('Bullet point exceeds 500 character limit');
        });

        it('should reject multiple bullet points', () => {
            const result = validateBulletPoint('First\nSecond');
            expect(result.valid).toBe(false);
            expect(result.error).toBe('Please enter only one bullet point at a time');
        });

        it('should accept valid input', () => {
            const result = validateBulletPoint('Valid bullet point');
            expect(result.valid).toBe(true);
            expect(result.sanitized).toBe('Valid bullet point');
        });
    });
});
