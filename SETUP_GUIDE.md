# Setup Guide - Resume Bullet Point Improver

## Error: "Unable to process request. Please try again"

This error occurs when the Google Gemini API key is not properly configured.

## Solution

### Step 1: Get a Google Gemini API Key

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Select a Google Cloud project (or create a new one)
5. Copy the generated API key

**Note:** Gemini API is free to use with generous rate limits!

### Step 2: Configure the API Key

1. Open the `.env` file in the root directory of the project
2. Replace `your_gemini_api_key_here` with your actual API key:

```
GEMINI_API_KEY=your-actual-api-key-here
PORT=3000
```

3. Save the file

### Step 3: Install Dependencies

```bash
npm install
```

This will install the Google Generative AI package.

### Step 4: Start the Server

```bash
npm run dev
```

You should see:
```
Server running on http://localhost:3000
```
(Without the API key warning)

### Step 5: Test the Application

1. Open http://localhost:3000 in your browser
2. Enter a bullet point like: "Worked on various projects"
3. Click "Improve Bullet Point"
4. You should see an improved version!

## Troubleshooting

### Still getting errors?

1. **Check API key format**: Make sure there are no extra spaces or quotes
2. **Check API is enabled**: Ensure the Generative Language API is enabled in your Google Cloud project
3. **Check server logs**: Look at the terminal where the server is running for detailed error messages
4. **Restart server**: After changing `.env`, always restart the server

### Common Issues

**"API configuration error"**
- Your API key is invalid or not properly configured
- Make sure you've enabled the Generative Language API in Google Cloud Console
- Get a new API key from Google AI Studio

**"Request timed out"**
- Network connection issue
- Gemini service might be slow
- Try again in a moment

**"Service temporarily unavailable"**
- You've hit the rate limit
- Wait a moment and try again
- Gemini has generous free tier limits

**"Too many requests"**
- You've hit the application rate limit (10 requests per minute)
- Wait a minute and try again

## Why Gemini?

✅ **Free to use** - Generous free tier with no credit card required
✅ **Fast** - Quick response times
✅ **Powerful** - High-quality text generation
✅ **Easy setup** - Simple API key generation

## API Limits

**Free Tier:**
- 60 requests per minute
- No cost for usage within limits

This is more than enough for personal use!

## Testing Without Gemini API

If you want to test the application without setting up Gemini:

1. You can test the validation, UI, and other features
2. The error handling will show appropriate messages
3. To fully test the improvement feature, you need a valid API key

## Need Help?

- Check Gemini documentation: https://ai.google.dev/docs
- Get API key: https://makersuite.google.com/app/apikey
- Enable API: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
