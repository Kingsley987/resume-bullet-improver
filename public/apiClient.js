/**
 * API client for communicating with backend
 */

const API_BASE_URL = '/api';
const TIMEOUT_MS = 10000;

/**
 * Make API request with timeout
 */
async function makeRequest(url, options) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        const data = await response.json();

        if (!response.ok) {
            // Handle specific HTTP errors
            if (response.status === 429) {
                throw new Error('Too many requests. Please wait a moment and try again');
            } else if (response.status === 400) {
                throw new Error(data.error || 'Invalid request');
            } else if (response.status === 500) {
                throw new Error(data.error || 'Unable to process request. Please try again');
            } else {
                throw new Error('Unable to process request. Please try again');
            }
        }

        return data;

    } catch (error) {
        clearTimeout(timeoutId);

        // Handle timeout
        if (error.name === 'AbortError') {
            throw new Error('Request timed out. Please try again');
        }

        // Handle network errors
        if (error instanceof TypeError && error.message.includes('fetch')) {
            throw new Error('Connection error. Please check your internet and retry');
        }

        // Re-throw other errors
        throw error;
    }
}

/**
 * Improve bullet point via API
 */
async function improveBulletPoint(bulletPoint, jobRole) {
    const url = `${API_BASE_URL}/improve`;
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            bulletPoint,
            jobRole: jobRole || undefined
        })
    };

    return makeRequest(url, options);
}
