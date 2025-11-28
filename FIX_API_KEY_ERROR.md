# 🔧 Fix "API key not valid" Error

## The Problem
Your API key is not working because **the Generative Language API is not enabled**.

## The Solution (2 minutes)

### Step 1: Enable the API ⚡

**Click this link:** https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com

1. Sign in with your Google account
2. Select your project (or create one)
3. Click the big blue **"ENABLE"** button
4. Wait 30 seconds

✅ **This fixes 90% of API key errors!**

---

### Step 2: Get a Fresh API Key 🔑

**Click this link:** https://makersuite.google.com/app/apikey

1. Click **"Create API Key"**
2. Select your project
3. **Copy the entire key** (looks like: `AIzaSy...`)

---

### Step 3: Update .env File 📝

Open your `.env` file and paste the key:

```env
GEMINI_API_KEY=AIzaSyYourNewKeyHere
PORT=3000
```

**Important:** No quotes, no spaces!

---

### Step 4: Test It 🧪

Run this command:

```bash
npm run test-api
```

**Expected output:**
```
✅ SUCCESS! API is working correctly
```

If you see this, you're done! 🎉

---

### Step 5: Start the App 🚀

```bash
npm run dev
```

Open: http://localhost:3000

---

## Still Not Working?

### Quick Checklist:

- [ ] Did you click "ENABLE" on the API page?
- [ ] Did you wait 30 seconds after enabling?
- [ ] Did you copy the ENTIRE API key?
- [ ] Is there NO space or quote in your .env file?
- [ ] Did you restart the server after changing .env?

### Try This:

1. **Delete your old API key** at https://makersuite.google.com/app/apikey
2. **Create a brand new one**
3. **Copy it carefully**
4. **Paste in .env** (no quotes!)
5. **Run:** `npm run test-api`

---

## Visual Guide

### ❌ Wrong .env format:
```env
GEMINI_API_KEY="AIzaSy..."  ← NO quotes!
GEMINI_API_KEY= AIzaSy...   ← NO space before!
GEMINI_API_KEY=AIzaSy...    ← NO space after!
```

### ✅ Correct .env format:
```env
GEMINI_API_KEY=AIzaSy...
PORT=3000
```

---

## Need More Help?

See **TROUBLESHOOTING.md** for detailed instructions.

---

## Summary

1. **Enable API:** https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
2. **Get Key:** https://makersuite.google.com/app/apikey
3. **Update .env:** Paste key (no quotes)
4. **Test:** `npm run test-api`
5. **Run:** `npm run dev`

That's it! 🎉
