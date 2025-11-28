# Troubleshooting Guide

## Error: "API key not valid"

### The Problem

Your Gemini API key is not being accepted by Google's servers. This is the most common issue.

### Solution Steps

#### Step 1: Verify the API is Enabled

**This is the most common cause!**

1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. Make sure you're signed in with the same Google account
3. Click **"ENABLE"** button
4. Wait a few seconds for it to activate

#### Step 2: Get a Fresh API Key

Your current key might be invalid. Get a new one:

1. Go to: https://makersuite.google.com/app/apikey
2. Click **"Create API Key"**
3. Select your Google Cloud project (or create new one)
4. **Copy the ENTIRE key** - it should look like: `AIzaSy...` (39 characters)
5. Make sure there are NO spaces, quotes, or line breaks

#### Step 3: Update Your .env File

Open `.env` and update it:

```env
GEMINI_API_KEY=AIzaSyYourActualKeyHere
PORT=3000
```

**Important:**
- No quotes around the key
- No spaces before or after
- The key should be exactly as copied from Google

#### Step 4: Restart the Server

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

#### Step 5: Test the API

Run our test script:

```bash
npm run test-api
```

You should see:
```
✅ SUCCESS! API is working correctly
```

---

## Common Issues

### Issue 1: "API key not valid"

**Cause:** The Generative Language API is not enabled

**Fix:**
1. Enable it here: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. Wait 1-2 minutes for it to activate
3. Restart your server

### Issue 2: "Permission denied" or 403 error

**Cause:** API not enabled or billing not set up

**Fix:**
1. Enable the API (see above)
2. In Google Cloud Console, make sure billing is enabled (even for free tier)
3. Go to: https://console.cloud.google.com/billing

### Issue 3: API key has spaces or quotes

**Wrong:**
```env
GEMINI_API_KEY="AIzaSy..."
GEMINI_API_KEY= AIzaSy...
GEMINI_API_KEY=AIzaSy... 
```

**Correct:**
```env
GEMINI_API_KEY=AIzaSy...
```

### Issue 4: Using old API key

**Fix:** Create a new API key at https://makersuite.google.com/app/apikey

### Issue 5: Wrong Google account

**Fix:** Make sure you're using the same Google account for:
- Creating the API key
- Enabling the API
- The Google Cloud project

---

## Step-by-Step: Complete Setup

### 1. Create Google Cloud Project (if needed)

1. Go to: https://console.cloud.google.com/
2. Click "Select a project" → "New Project"
3. Name it (e.g., "Resume Improver")
4. Click "Create"

### 2. Enable the Generative Language API

1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. Select your project
3. Click "ENABLE"
4. Wait for confirmation

### 3. Create API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Select your project
4. Copy the key (starts with `AIzaSy`)

### 4. Add to .env

```env
GEMINI_API_KEY=AIzaSyYourActualKeyHere
PORT=3000
```

### 5. Test

```bash
npm run test-api
```

---

## Still Not Working?

### Check These:

1. ✅ API is enabled: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. ✅ Using correct Google account
3. ✅ API key copied correctly (no spaces)
4. ✅ Server restarted after changing .env
5. ✅ Internet connection working

### Get More Help:

Run the test script for detailed diagnostics:
```bash
npm run test-api
```

Check Google's documentation:
- API Keys: https://ai.google.dev/tutorials/setup
- Enable API: https://ai.google.dev/tutorials/setup#api-key

---

## Quick Test Commands

```bash
# Test your API key
npm run test-api

# Start the server
npm run dev

# Run unit tests
npm test
```

---

## Success Checklist

- [ ] Generative Language API is enabled
- [ ] API key created and copied
- [ ] .env file updated (no quotes/spaces)
- [ ] Server restarted
- [ ] `npm run test-api` shows success
- [ ] Application works at http://localhost:3000

Once all checkboxes are complete, your application should work! 🎉
