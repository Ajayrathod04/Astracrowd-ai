# 🛡️ Anti-Plan: Deterministic-First Resilience

AstraCrowd AI follows a **Safety-Critical Architecture** where the system remains fully functional even if the AI layer goes offline.

### 1. Failover: Deterministic Logic
- **Scenario**: Gemini API exceeds quota or returns invalid JSON.
- **Action**: Switch to `RULE_ENGINE_V1`.
- **Logic**: If `zone_density > 0.85` -> Trigger `EMERGENCY_DISPERSAL`.
- **Result**: Immediate routing suggestions based on pure occupancy stats.

### 2. Resilience: Mock Telemetry Persistence
- **Scenario**: Backend loses connection to IoT sensors.
- **Action**: Pulse to `SIM_SYNC` mode.
- **Logic**: Use historical average flow rates to maintain the dashboard "Live" state until connection is restored.

### 3. Scalability: Dynamic Burst Handling
- **Scenario**: Traffic spikes during halftime peak.
- **Action**: Vertical/Horizontal scaling via Cloud Run.
- **Constraint**: Latency must stay below `250ms` for all visualization endpoints.

### 4. Data Corruption Shield
- **Scenario**: Garbage inputs from sensors.
- **Action**: Sanitize and Bound (0.0 to 1.0). Outliers are discarded automatically.

**Core Philosophy**: AI is an *optimization layer*, not a *dependency*.
