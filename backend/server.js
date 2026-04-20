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

// =======================
// CORE API ROUTES (FRONTEND COMPATIBILITY)
// =======================

// Backend logic continues below...


app.get('/api/metrics', (req, res) => {
    res.json(crowdData);
});

app.post('/api/predict', async (req, res) => {
    try {
        const { zoneId, prompt: userPrompt } = req.body;
        const targetZones = zoneId ? crowdData.zones.filter(z => z.id === zoneId) : crowdData.zones;

        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'PLACEHOLDER_KEY') {
            return res.json(getDeterministicPrediction(targetZones));
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `Context: Stadium Crowd AI. Telemetry: ${JSON.stringify(targetZones)}. Query: ${userPrompt || "Report density status"}. Format: JSON { "prediction": "string", "recommendedActions": ["string"], "riskLevel": "Low|Moderate|High|CRITICAL" }`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const jsonStr = text.match(/\{[\s\S]*\}/)?.[0] || text;
        res.json(JSON.parse(jsonStr));
    } catch (error) {
        console.error("AI Error:", error.message);
        res.json(getDeterministicPrediction(crowdData.zones));
    }
});

// =======================
// USER'S CUSTOM ROUTES (WINNING EDGE)
// =======================

app.post("/ask", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    res.json({ success: true, response: result.response.text() });
  } catch (error) {
    res.status(500).json({ success: false, error: "AI failed." });
  }
});

app.post("/smart", async (req, res) => {
  try {
    const { crowd_density } = req.body;
    if (crowd_density > 0.8) {
      return res.json({ mode: "deterministic", action: "🚨 Trigger emergency dispersal" });
    }
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`Suggest crowd management action for density ${crowd_density}`);
    res.json({ mode: "AI", response: result.response.text() });
  } catch (err) {
    res.json({ mode: "fallback", action: "Use manual crowd control strategy" });
  }
});

const path = require("path");

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 5000;

// Serve static files from the frontend
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));

// Wildcard route to serve index.html for React Router
app.get("*", (req, res) => {
  if (!req.path.startsWith("/api") && !req.path.startsWith("/ask") && !req.path.startsWith("/smart")) {
    res.sendFile(path.join(distPath, "index.html"));
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
