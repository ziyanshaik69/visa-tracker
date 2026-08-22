# Visa Tracker - Deployment Guide

## Quick Deploy to Netlify (Free)

### Step 1: Initialize Git Repository
```bash
cd "c:\Users\ACER\visa tracker"
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named `visa-tracker`
3. Don't initialize with README (we already have one)

### Step 3: Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/visa-tracker.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy Frontend to Netlify
1. Go to https://netlify.com
2. Sign up with GitHub (or email)
3. Click "New site from Git"
4. Select your `visa-tracker` repository
5. Configure settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.` (current directory)
6. Click "Deploy site"
7. Your site will be live at: `https://your-site.netlify.app`

### Step 5: Deploy Backend to Railway (Free)

#### Option A: Deploy Flask Backend to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your `visa-tracker` repository
5. Add environment variables (if needed)
6. Railway will auto-detect Flask app
7. Get your backend URL from Railway dashboard

#### Option B: Deploy Flask Backend to Render (Free)

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Select your repository
5. Use these settings:
   - **Name**: visa-tracker-api
   - **Environment**: Python 3
   - **Build command**: `pip install -r backend/requirements.txt`
   - **Start command**: `cd backend && python app.py`
   - **Instance**: Free tier

### Step 6: Update Frontend API URL

After getting your backend URL, update `script.js`:

Replace:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

With:
```javascript
const API_BASE_URL = 'https://your-backend-url.railway.app/api';
// or
const API_BASE_URL = 'https://your-backend-url.onrender.com/api';
```

Then push changes:
```bash
git add script.js
git commit -m "Update API URL for production"
git push
```

Netlify will auto-redeploy with the new changes.

### Step 7: Share on LinkedIn

Once deployed, your URL will be:
- **Frontend**: https://your-site.netlify.app
- **Full Stack Working**: Once backend is connected

Share on LinkedIn:
```
🛂 Visa Status Predictor - Now Live!

I've built a full-stack web application that predicts visa approval status!

✨ Features:
- 📋 Intelligent prediction form
- 📊 Statistics dashboard
- 💾 Prediction history tracking

🔗 Check it out: https://your-site.netlify.app

Tech Stack: Flask, Python ML, HTML/CSS/JavaScript

#WebDevelopment #MachineLearning #VisaTracker
```

## Troubleshooting

### API Not Connecting
- Check that backend URL in `script.js` is correct
- Make sure backend has CORS enabled (✅ already configured in Flask)
- Test backend URL in browser: `https://your-backend-url/api/health`

### Database Issues
- Each Railway/Render deployment gets a fresh database
- Predictions are stored locally in SQLite
- Consider upgrading to PostgreSQL for production

### File Structure Issue
Netlify expects these files in root:
- ✅ index.html
- ✅ styles.css
- ✅ script.js
- ✅ README.md
- ✅ netlify.toml (optional)

## Environment Variables

For sensitive data (not needed initially):
```bash
# In Netlify deployment settings
API_BASE_URL=https://your-backend-url.com/api
```

## Post-Deployment Checklist

- [ ] Frontend deployed to Netlify
- [ ] Backend deployed to Railway/Render
- [ ] API URL updated in script.js
- [ ] Test prediction form works
- [ ] Verify database operations
- [ ] Share on LinkedIn
- [ ] Monitor analytics on Netlify dashboard

## Cost

- **Netlify**: Free tier ✅
- **Railway**: Free tier ($5/month credit) ✅
- **Render**: Free tier ✅

Total cost: $0/month initially!

## Next Steps

1. Add authentication (Firebase, Auth0)
2. Upgrade to PostgreSQL database
3. Add more prediction features
4. Collect real visa data for better predictions
5. Add analytics and monitoring
