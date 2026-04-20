#!/bin/bash

# Configuration
PROJECT_ID=$(gcloud config get-value project)
REGION="us-central1"

# Check if GEMINI_API_KEY is provided as an env var or prompt for it
if [ -z "$GEMINI_API_KEY" ]; then
    read -p "Enter your GEMINI_API_KEY: " GEMINI_API_KEY
fi

if [ -z "$PROJECT_ID" ]; then
    echo "❌ Error: No Google Cloud Project ID found. Please run 'gcloud config set project YOUR_PROJECT_ID'"
    exit 1
fi

echo "🚀 Deploying AstraCrowd AI to Cloud Run (Project: $PROJECT_ID)..."

# 1. Deploy Backend
echo "📦 Building and Deploying Backend..."
gcloud run deploy astracrowd-backend \
  --source ./backend \
  --region $REGION \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=$GEMINI_API_KEY

if [ $? -ne 0 ]; then
    echo "❌ Backend deployment failed"
    exit 1
fi

# Get Backend URL
BACKEND_URL=$(gcloud run services describe astracrowd-backend --region $REGION --format 'value(status.url)')
echo "✅ Backend deployed at: $BACKEND_URL"

# 2. Deploy Frontend
echo "📦 Building and Deploying Frontend..."
# We pass the Backend URL as a build-time environment variable
gcloud run deploy astracrowd-frontend \
  --source ./frontend \
  --region $REGION \
  --allow-unauthenticated \
  --set-build-env-vars VITE_API_URL=$BACKEND_URL

if [ $? -ne 0 ]; then
    echo "❌ Frontend deployment failed"
    exit 1
fi

echo "✨ Deployment Complete!"
echo "🔗 Frontend URL: $(gcloud run services describe astracrowd-frontend --region $REGION --format 'value(status.url)')"
