# Get the current Google Cloud Project ID
$PROJECT_ID = gcloud config get-value project
$REGION = "us-central1"

if (-not $PROJECT_ID) {
    Write-Host "❌ Error: No Google Cloud Project ID found. Please run 'gcloud config set project YOUR_PROJECT_ID'" -ForegroundColor Red
    exit
}

# Ask for the API Key
$GEMINI_API_KEY = Read-Host "Enter your GEMINI_API_KEY"

if (-not $GEMINI_API_KEY) {
    Write-Host "❌ Error: GEMINI_API_KEY is required." -ForegroundColor Red
    exit
}

Write-Host "`n🚀 Deploying AstraCrowd AI (Full-Stack Monolith) to Cloud Run..." -ForegroundColor Cyan

# Deploy Everything in One Command
# This uses the root Dockerfile we just created
gcloud run deploy astracrowd-ai `
  --source . `
  --region $REGION `
  --allow-unauthenticated `
  --set-env-vars GEMINI_API_KEY=$GEMINI_API_KEY

if ($LASTEXITCODE -ne 0) { 
    Write-Host "❌ Deployment failed" -ForegroundColor Red
    exit 
}

$FINAL_URL = gcloud run services describe astracrowd-ai --region $REGION --format 'value(status.url)'

Write-Host "`n✨ Deployment Complete!" -ForegroundColor Cyan
Write-Host "🔗 Your System is live at: $FINAL_URL" -ForegroundColor Green
Write-Host "ℹ️  (Frontend and Backend are now on the same URL)" -ForegroundColor Gray
