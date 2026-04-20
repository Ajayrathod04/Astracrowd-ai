# 🛰️ AstraCrowd AI: High-Performance Workflow

The AstraCrowd engine operates on a multi-stage **Intelligence Pipeline** to ensure zero-latency crowd management.

### 1. Digital Twin Simulation (DTS)
- **Engine**: Node.js Event Loop based simulation.
- **Output**: Real-time telemetry (Density, Flow Rate, Velocity) across 5 high-priority zones.
- **Frequency**: 5000ms sync interval.

### 2. Edge Processing & Validation
- Backend validates incoming telemetry against capacity thresholds.
- **Deterministic Check**: Immediate triggering of emergency protocols if density > 85% (Independent of AI).

### 3. Cognitive AI Overlay (Gemini 1.5 Flash)
- Validated data is sent to the **Crowd Intelligence Agent**.
- AI performs multi-modal reasoning: Historical Pattern Matching + Real-time Anomaly Detection.

### 4. Dynamic Routing Execution
- AI-defined "Optimal Routes" are pushed to the routing engine.
- Weighted Pathfinding: Dijkstra-style logic adjusted by AI-predicted weights.

### 5. Frontend Visualization (Glass-UI)
- React renders the 3D-simulated heatmap and live metrics.
- WebSocket-like polling for seamless state updates.

### 6. Deployment & Orchestration
- **Runtime**: Containerized via Docker.
- **Cloud**: Google Cloud Run with Auto-scaling and Global Load Balancing.
