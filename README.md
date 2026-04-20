# AstraCrowd AI | Next-Gen Venue Intelligence

AstraCrowd AI is a production-ready, AI-powered crowd intelligence and smart routing system designed for large venues, stadiums, and smart cities. It leverages digital twin simulation and Gemini AI to predict congestion, optimize routes, and manage emergency protocols.

## 🚀 Features

- **Digital Twin Simulation**: Real-time mock data engine simulating crowd movement across multiple zones.
- **AI Prediction (Gemini 1.5 Flash)**: Predicts congestion surges and suggests actionable safety protocols.
- **Dynamic Heatmap**: Interactive spatial visualization of crowd density.
- **Smart Routing**: Suggests optimal paths to avoid congested areas.
- **Transport Hub Integration**: Live status of metro stations and shuttle loops.
- **Emergency Alert System**: Automated protocol deployment for high-risk zones.

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, Vite.
- **Backend**: Node.js, Express, Axios, Google Generative AI (Gemini).
- **Design**: Premium Glassmorphism UI with Dark Mode support.

## 📦 Installation

### 1. Clone the repository
```bash
git clone <repo-url>
cd AstraCrowd-AI
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

## 🌐 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/metrics` | GET | Returns live crowd data and global metrics. |
| `/api/predict` | POST | Generates AI predictions for crowd behavior. |
| `/api/routes` | GET | Returns optimized routing suggestions. |
| `/api/alerts` | GET | Fetches active emergency alerts. |

## 🛡️ License

MIT License. See `LICENSE` for more details.

---
Built with ❤️ by AstraCrowd Engineering Team.
