# 🚢 Cloud Deployment Guide: AstraCrowd AI

AstraCrowd AI is fully containerized and ready for deployment to any modern cloud provider (Google Cloud Run, AWS App Runner, Azure Container Apps, or Vercel).

### 🐳 Method 1: Docker Compose (Local/VPS)
Run the entire stack with a single command:
```bash
docker-compose up --build
```
*Note: Ensure you have a `.env` file in the `backend` folder with your `GEMINI_API_KEY`.*

### ☁️ Method 2: Google Cloud Run (Recommended)
This is the fastest path to a live public URL.

#### 1. Backend Deployment
```bash
cd backend
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/astracrowd-backend
gcloud run deploy astracrowd-backend \
  --image gcr.io/YOUR_PROJECT_ID/astracrowd-backend \
  --platform managed \
  --set-env-vars GEMINI_API_KEY=your_key_here \
  --allow-unauthenticated
```

#### 2. Frontend Deployment
*Ensure your `frontend/src/utils/constants.js` or API calls point to the production backend URL instead of localhost.*
```bash
cd ../frontend
# Update vite.config.js proxy or API base URL
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/astracrowd-frontend
gcloud run deploy astracrowd-frontend \
  --image gcr.io/YOUR_PROJECT_ID/astracrowd-frontend \
  --platform managed \
  --allow-unauthenticated
```

### 🚅 Method 3: Vercel (Frontend Only)
1. Push your code to GitHub.
2. Import the project in Vercel.
3. Set the root directory to `frontend`.
4. Add environment variables for API endpoints.

---
### 🛠️ Runtime Validation
After deployment, verify that:
- [ ] `/api/metrics` returns the simulation telemetry.
- [ ] `/ask` responds with Gemini insights.
- [ ] `/smart` handles density-based deterministic fallbacks.
