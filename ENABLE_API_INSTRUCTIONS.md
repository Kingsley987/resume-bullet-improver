# 🚨 Your API Key is Invalid - Here's Why

## The Problem

Your API key format is **correct**, but Google is rejecting it with:
```
API_KEY_INVALID - API key not valid
```

This means: **The Generative Language API is NOT enabled for your project.**

---

## ✅ Solution: Enable the API (Step-by-Step)

### Step 1: Find Your Project

Your API key is associated with a Google Cloud project. You need to enable the API for that specific project.

1. Go to: https://makersuite.google.com/app/apikey
2. Look at your API key
3. Note which **project** it's associated with

### Step 2: Enable the Generative Language API

**Option A: Direct Link (Easiest)**

Click this link and make sure you select the SAME project as your API key:
https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com

1. **Select the correct project** (top of page)
2. Click **"ENABLE"**
3. Wait 30-60 seconds

**Option B: Manual Navigation**

1. Go to: https://console.cloud.google.com/
2. Select your project (top left)
3. Go to "APIs & Services" → "Library"
4. Search for "Generative Language API"
5. Click on it
6. Click "ENABLE"

### Step 3: Verify It's Enabled

After enabling, go to:
https://console.cloud.google.com/apis/dashboard

You should see "Generative Language API" in the list of enabled APIs.

### Step 4: Wait and Test

Sometimes it takes a minute for the API to activate.

1. Wait 1-2 minutes
2. Run: `npm run test-api`
3. You should see: ✅ SUCCESS!

---

## 🔄 Alternative: Create New API Key with API Enabled

If the above doesn't work, create a fresh setup:

### Step 1: Create New Project

1. Go to: https://console.cloud.google.com/
2. Click "Select a project" → "NEW PROJECT"
3. Name it: "Resume Improver"
4. Click "CREATE"

### Step 2: Enable API for New Project

1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. **Select your NEW project**
3. Click "ENABLE"
4. Wait for confirmation

### Step 3: Create API Key for New Project

1. Go to: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. **Select your NEW project**
4. Copy the key

### Step 4: Update .env

```env
GEMINI_API_KEY=your_new_key_here
PORT=3000
```

### Step 5: Test

```bash
npm run test-api
```

---

## 🎯 Common Mistakes

### Mistake 1: Wrong Project Selected

When enabling the API, you MUST select the same project that your API key belongs to.

**Check:**
- API key project: https://makersuite.google.com/app/apikey
- Enabled APIs: https://console.cloud.google.com/apis/dashboard

They must match!

### Mistake 2: Not Waiting

After enabling the API, wait 1-2 minutes before testing.

### Mistake 3: API Key Restrictions

If your API key has restrictions (IP, referrer, etc.), it might be blocked.

**Fix:**
1. Go to: https://console.cloud.google.com/apis/credentials
2. Find your API key
3. Click "Edit"
4. Under "API restrictions" → Select "Don't restrict key" (for testing)
5. Save

---

## 📋 Checklist

Complete these in order:

- [ ] Go to https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
- [ ] Select the SAME project as your API key
- [ ] Click "ENABLE"
- [ ] Wait 1-2 minutes
- [ ] Run `npm run test-api`
- [ ] See ✅ SUCCESS message

If you complete all steps and still get an error, create a NEW project and API key.

---

## 🆘 Still Not Working?

### Option 1: Check API Status

Go to: https://console.cloud.google.com/apis/dashboard

Look for "Generative Language API" - it should be listed and enabled.

### Option 2: Check API Key Details

Go to: https://console.cloud.google.com/apis/credentials

Find your API key and check:
- Is it enabled?
- Are there restrictions?
- Which project is it in?

### Option 3: Create Everything Fresh

1. New project
2. Enable API
3. New API key
4. Test immediately

This guarantees everything is set up correctly.

---

## 💡 Why This Happens

Google requires you to explicitly enable each API before using it. Even though you have an API key, it won't work until you enable the specific API (Generative Language API) for that project.

Think of it like:
- API Key = Your ID card
- Enabled API = Permission to enter a specific building

You have the ID card, but you need permission for this specific building!

---

## ✅ Success Looks Like This

When you run `npm run test-api`, you should see:

```
=== Testing Gemini API Configuration ===

✅ API key found in .env
   Key starts with: AIzaSy...
   Key length: 39 characters

Testing API connection...

✅ SUCCESS! API is working correctly
   Response: Hello, API is working!

Your Gemini API is configured correctly! 🎉
```

Once you see this, run `npm run dev` and your application will work!
