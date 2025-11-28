import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const TIMEOUT_MS = 10000; // 10 second timeout

/**
 * Construct prompt for AI service
 */
function buildPrompt(bulletPoint, jobRole) {
    let prompt = `You are a professional resume writer. Improve the following resume bullet point by:
1. Correcting any grammar or spelling errors
2. Using strong action verbs
3. Quantifying achievements where possible
4. Maintaining professional tone
5. Keeping the output concise (one line)

`;

    if (jobRole) {
        prompt += `Optimize this bullet point for a ${jobRole} position.\n\n`;
    }

    prompt += `Bullet Point: ${bulletPoint}\n\nReturn only the improved bullet point, nothing else.`;

    return prompt;
}

/**
 * Improve bullet point using Gemini AI
 */
export async function improveBulletPoint(bulletPoint, jobRole = null) {
    try {
        const prompt = buildPrompt(bulletPoint, jobRole);

        // Get the generative model
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Create abort controller for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

        // Generate content with timeout
        const generatePromise = model.generateContent(prompt);
        
        const result = await Promise.race([
            generatePromise,
            new Promise((_, reject) => {
                controller.signal.addEventListener('abort', () => {
                    reject(new Error('AbortError'));
                });
            })
        ]);

        clearTimeout(timeoutId);

        const response = await result.response;
        const improved = response.text().trim();

        if (!improved) {
            throw new Error('No response from AI service');
        }

        return {
            success: true,
            improved
        };

    } catch (error) {
        console.error('=== AI Service Error ===');
        console.error('Error message:', error.message);
        console.error('Error name:', error.name);
        console.error('Full error:', error);
        console.error('========================');

        // Handle timeout
        if (error.message === 'AbortError') {
            return {
                success: false,
                error: 'Request timed out. Please try again'
            };
        }

        // Handle authentication/API key errors
        if (error.message?.includes('API key') || 
            error.message?.includes('API_KEY') ||
            error.message?.includes('API_KEY_INVALID') ||
            error.status === 400) {
            console.error('Gemini API key issue detected');
            console.error('Please check:');
            console.error('1. API key is correct in .env file');
            console.error('2. Generative Language API is enabled at:');
            console.error('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
            return {
                success: false,
                error: 'API key error. Please ensure the Generative Language API is enabled in Google Cloud Console.'
            };
        }

        // Handle rate limiting
        if (error.message?.includes('quota') || 
            error.message?.includes('rate limit') ||
            error.status === 429) {
            return {
                success: false,
                error: 'Service temporarily unavailable. Please try again in a moment.'
            };
        }

        // Handle permission errors
        if (error.status === 403) {
            return {
                success: false,
                error: 'API access denied. Please enable the Generative Language API in Google Cloud Console.'
            };
        }

        // Generic error with more details
        console.error('Returning generic error to user');
        return {
            success: false,
            error: `Unable to process request: ${error.message || 'Unknown error'}`
        };
    }
}
