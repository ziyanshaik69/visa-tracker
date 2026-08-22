#!/bin/bash
# Quick deployment script for Netlify
# Run this after setting up GitHub repository

echo "🚀 Preparing Visa Tracker for Netlify deployment..."

# Stage all files
git add .

# Create initial commit
git commit -m "🎉 Initial commit - Visa Status Predictor ready for production"

echo ""
echo "✅ Git repository ready!"
echo ""
echo "📋 Next Steps:"
echo "1. Create GitHub account at https://github.com"
echo "2. Create new repository at https://github.com/new"
echo "3. Name it: visa-tracker"
echo "4. Run these commands:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/visa-tracker.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "5. Go to https://netlify.com and connect your GitHub repo"
echo "6. Netlify will auto-deploy your site!"
echo ""
echo "🔗 Your site will be at: https://your-site.netlify.app"
