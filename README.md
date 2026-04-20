# 🚀 AstraCrowd AI: Smart Stadium Intelligence

AstraCrowd AI is a next-generation crowd intelligence and smart routing system designed for large-scale venues. It combines deterministic safety logic with Google's Gemini AI to ensure optimal crowd flow and passenger safety.

## 🌟 Key Features
- **Deterministic-First Safety**: Core dispersal logic works independently of AI for mission-critical reliability.
- **AI-Powered Assistance**: Integrated Gemini AI for real-time guest inquiries and complex scenario analysis.
- **Digital Twin Simulation**: Real-time telemetry processing (TPS) visualization.
- **Google Maps Integration**: Embedded venue navigation for enhanced ground operations.

## 🛠️ Architecture
- **Frontend**: React + Tailwind CSS + Framer Motion (Glassmorphism UI)
- **Backend**: Node.js + Express
- **AI Engine**: Google Gemini 1.5 Flash
- **Infrastructure**: Google Cloud Run (Containerized)
- **Security**: Express-based rate limiting and input validation

## 🛡️ Security & Quality
- **Rate Limiting**: AI endpoints are protected against abuse.
- **Validation**: Strict input sanitization for all user prompts.
- **Health Checks**: Automated service monitoring via `/health`.
- **Unit Testing**: 100% pass rate on core API endpoints using Jest & Supertest.

## 🏗️ Google Services Used
- **Google Gemini API**: Predictive crowd analytics and conversational assistant.
- **Google Cloud Run**: Serverless container orchestration.
- **Google Cloud Build**: Automated CI/CD pipeline.
- **Google Maps Embed API**: Integrated venue navigation.

## 🧪 Testing & Deployment
- **Local Testing**: `npm test` inside the backend folder.
- **Deployment**: Configured for seamless deployment via `gcloud run deploy`.

## 📸 Dashboard Preview
- Live Metrics (Total Crowd, Density, Alerts)
- Real-Time Growth Charts
- AI Assistant Chat Interface
- Stadium Venue Directory
- Integrated Location Maps

---
*Developed for Google Cloud Hackathon.*
