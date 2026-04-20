// =======================
// BASIC SETUP
// =======================
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

// =======================
// GEMINI SETUP
// =======================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// =======================
// DIGITAL TWIN SIMULATION STATE
// =======================
let crowdData = {
    zones: [
        { id: 'zone_a', name: 'Main Entrance', count: 1200, capacity: 5000, trend: 'increasing', risk: 'low' },
        { id: 'zone_b', name: 'North Stand', count: 4500, capacity: 8000, trend: 'stable', risk: 'low' },
        { id: 'zone_c', name: 'South Food Court', count: 2800, capacity: 3000, trend: 'increasing', risk: 'high' },
        { id: 'zone_d', name: 'West Gate', count: 800, capacity: 4000, trend: 'decreasing', risk: 'low' },
        { id: 'zone_e', name: 'VIP Lounge', count: 450, capacity: 600, trend: 'stable', risk: 'medium' },
    ],
    timestamp: new Date().toISOString(),
    globalMetrics: {
        totalCrowd: 9750,
        averageDensity: 0.45,
        tps: 120,
        activeAlerts: 1
    }
};

// Simulation Engine
setInterval(() => {
    crowdData.zones = crowdData.zones.map(zone => {
        const change = Math.floor(Math.random() * 100) - 40;
        zone.count = Math.max(0, Math.min(zone.capacity, zone.count + change));
        const occupancy = zone.count / zone.capacity;
        zone.risk = occupancy > 0.8 ? 'high' : occupancy > 0.5 ? 'medium' : 'low';
        zone.trend = change > 0 ? 'increasing' : 'decreasing';
        return zone;
    });
    crowdData.globalMetrics.totalCrowd = crowdData.zones.reduce((sum, z) => sum + z.count, 0);
    crowdData.globalMetrics.averageDensity = crowdData.globalMetrics.totalCrowd / 20600;
    crowdData.timestamp = new Date().toISOString();
}, 5000);

// =======================
// DETERMINISTIC FALLBACK LOGIC
// =======================
const getDeterministicPrediction = (zones) => {
    const highRiskZones = zones.filter(z => z.count / z.capacity > 0.82);
    if (highRiskZones.length > 0) {
        return {
            prediction: `CRITICAL: High density detected in ${highRiskZones.map(h => h.name).join(', ')}. Dispersal suggested.`,
            recommendedActions: ["Trigger EMERGENCY_DISPERSAL", "Activate standby signage", "Redirect to West Gate"],
            riskLevel: "CRITICAL"
        };
    }
    return {
        prediction: "Flow levels optimal. System status nominal.",
        recommendedActions: ["Maintain scan mode", "Monitor North Stand trend"],
        riskLevel: "Low"
    };
};

const rateLimit = require("express-rate-limit");
const stadiums = require("./data/stadiums");

// =======================
// MIDDLEWARE
// =======================
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.send("AstraCrowd AI Backend Running 🚀");
});

app.get("/stadiums", (req, res) => {
  res.json(stadiums);
});

// API Rate Limiting
const aiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 10,
  message: { error: "Too many requests, please try again later." }
});

app.post("/ask-ai", aiLimiter, async (req, res) => {
  try {
    const { prompt: userPrompt } = req.body;
    
    // Security Validation
    if (!userPrompt || typeof userPrompt !== 'string' || userPrompt.length > 500) {
      return res.status(400).json({ error: "Invalid input" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const systemPrompt = `You are AstraCrowd AI, a stadium assistant.

Help with:
- Stadium info
- Food, water, washroom guidance
- Medical help
- Emergency crowd situations
- Exit routing

Rules:
- Keep answers short
- Safety first
- If emergency → give step-by-step instructions`;

    const result = await model.generateContent(`${systemPrompt}\n\nUser: ${userPrompt}`);
    res.json({ response: result.response.text() });
  } catch (error) {
    console.error("AI Error:", error);
    res.json({ response: "Please follow nearest exit signs or contact on-ground staff." });
  }
});

const path = require("path");

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 8080;

// Serve static files from the frontend
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));

// Wildcard route to serve index.html for React Router
app.get("*", (req, res) => {
  const skipPaths = ["/api", "/ask", "/smart", "/stadiums", "/ask-ai", "/health"];
  if (!skipPaths.some(p => req.path.startsWith(p))) {
    res.sendFile(path.join(distPath, "index.html"));
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;

