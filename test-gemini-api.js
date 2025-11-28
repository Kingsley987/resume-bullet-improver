import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

async function testGeminiAPI() {
    console.log('=== Testing Gemini API Configuration ===\n');
    
    // Check if API key exists
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
        console.error('❌ GEMINI_API_KEY not found in .env file');
        console.log('\nPlease add your API key to .env:');
        console.log('GEMINI_API_KEY=your_actual_key_here');
        process.exit(1);
    }
    
    console.log('✅ API key found in .env');
    console.log(`   Key starts with: ${apiKey.substring(0, 10)}...`);
    console.log(`   Key length: ${apiKey.length} characters\n`);
    
    // Test API connection
    console.log('Testing API connection...\n');
    
    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        
        const result = await model.generateContent('Say "Hello, API is working!"');
        const response = await result.response;
        const text = response.text();
        
        console.log('✅ SUCCESS! API is working correctly');
        console.log(`   Response: ${text}\n`);
        console.log('Your Gemini API is configured correctly! 🎉');
        console.log('You can now use the Resume Bullet Point Improver.\n');
        
    } catch (error) {
        console.error('❌ API TEST FAILED\n');
        console.error('Error:', error.message);
        console.error('\n=== Troubleshooting Steps ===\n');
        
        if (error.message.includes('API key not valid') || error.message.includes('API_KEY_INVALID')) {
            console.log('Issue: Invalid API Key\n');
            console.log('Solutions:');
            console.log('1. Verify your API key at: https://makersuite.google.com/app/apikey');
            console.log('2. Make sure you copied the ENTIRE key (no spaces or line breaks)');
            console.log('3. Try creating a NEW API key');
            console.log('4. Ensure the Generative Language API is enabled:');
            console.log('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
        } else if (error.message.includes('403') || error.message.includes('permission')) {
            console.log('Issue: Permission Denied\n');
            console.log('Solutions:');
            console.log('1. Enable the Generative Language API:');
            console.log('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
            console.log('2. Make sure billing is enabled (even for free tier)');
        } else {
            console.log('Issue: Unknown Error\n');
            console.log('Solutions:');
            console.log('1. Check your internet connection');
            console.log('2. Try again in a few minutes');
            console.log('3. Check Google Cloud Console for any issues');
        }
        
        console.log('\n=== Need Help? ===');
        console.log('See SETUP_GUIDE.md for detailed instructions\n');
        
        process.exit(1);
    }
}

testGeminiAPI();
