import { type DashboardState } from "@/data/timelineData";

interface DashboardProps {
  state: DashboardState;
}

const capabilityColors: Record<string, string> = {
  hacking: "#f44336",
  coding: "#4caf50",
  bioweapons: "#ff9800",
  robotics: "#2196f3",
  politics: "#9c27b0",
  forecasting: "#e91e63",
};

const capabilityIcons: Record<string, string> = {
  hacking: "🔓",
  coding: "</>",
  bioweapons: "☣",
  robotics: "🤖",
  politics: "🏛",
  forecasting: "📊",
};

export default function Dashboard({ state }: DashboardProps) {
  const capEntries = Object.entries(state.capabilities) as [string, number][];

  return (
    <div className="dashboard-sidebar" style={{ fontFamily: "'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif" }}>
      {/* Timeline Badge */}
      <div className="dashboard-widget" style={{ textAlign: "center" }}>
        <span className="timeline-badge">{state.timelineBadge}</span>
      </div>

      {/* Agent Name */}
      <div className="dashboard-widget" style={{ textAlign: "center", marginTop: "0.5rem" }}>
        <div style={{ fontSize: "1.1em", fontWeight: "bold" }}>{state.agentName}</div>
      </div>

      {/* Radar Chart (simplified as capability bars) */}
      <div className="dashboard-widget" style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "0.8rem", background: "#fafaf2" }}>
        <div style={{ fontSize: "0.75em", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem", color: "#666" }}>
          AI Capabilities
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.3rem" }}>
          {capEntries.map(([key, value]) => (
            <div key={key} className="capability-meter">
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "20px",
                height: "20px",
                borderRadius: "3px",
                background: capabilityColors[key],
                color: "#fff",
                fontSize: "0.65em",
                flexShrink: 0,
              }}>
                {capabilityIcons[key]}
              </span>
              <span style={{ textTransform: "capitalize", fontSize: "0.75em", minWidth: "55px" }}>{key}</span>
            </div>
          ))}
        </div>

        {/* Compute Indicator */}
        <div style={{ marginTop: "0.8rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ fontSize: "0.75em", fontWeight: "bold" }}>Compute</div>
          <div style={{ flex: 1, position: "relative" }}>
            <svg viewBox="0 0 80 80" width="70" height="70" style={{ display: "block", margin: "0 auto" }}>
              <circle cx="40" cy="40" r="32" fill="none" stroke="#e0e0d8" strokeWidth="8" />
              <circle
                cx="40" cy="40" r="32" fill="none"
                stroke="#111"
                strokeWidth="8"
                strokeDasharray={`${state.compute * 2.01} ${201 - state.compute * 2.01}`}
                strokeDashoffset="50"
                strokeLinecap="round"
                style={{ transition: "stroke-dasharray 0.5s ease" }}
              />
              <text x="40" y="44" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#111">
                {state.compute}%
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Agent Copies */}
      <div className="dashboard-widget" style={{ fontSize: "0.8em", textAlign: "center" }}>
        <div>
          <strong style={{ color: "#d32f2f" }}>{state.agentCopies}</strong>{" "}
          <span>{state.agentName.split(" ")[0]} copies thinking at{" "}</span>
          <strong style={{ color: "#d32f2f" }}>{state.agentSpeed}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "2px", marginTop: "4px", flexWrap: "wrap" }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "1px",
                background: i < Math.min(15, Math.floor(state.compute / 7)) ? "#d32f2f" : "#c8e6c9",
              }}
            />
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="dashboard-widget" style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "0.3rem",
        borderTop: "1px solid #ddd",
        borderBottom: "1px solid #ddd",
        padding: "0.5rem 0",
      }}>
        {Object.entries(state.metrics).map(([key, value]) => (
          <div key={key} className="metric-card">
            <div className="metric-value" style={{
              color: key === "approval" && value.startsWith("-") ? "#d32f2f" : "#111"
            }}>
              {value}
            </div>
            <div className="metric-label">{key}</div>
          </div>
        ))}
      </div>

      {/* Technology Status */}
      <div className="dashboard-widget">
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7em", marginBottom: "0.3rem" }}>
          <span style={{ color: "#4caf50", fontWeight: "bold" }}>Currently Exists</span>
          <span style={{ color: "#ff9800", fontWeight: "bold" }}>Emerging Tech</span>
          <span style={{ color: "#f44336", fontWeight: "bold" }}>Science Fiction</span>
        </div>
        <div style={{ display: "flex", gap: "2px" }}>
          {Array.from({ length: state.techStatus.exists }).map((_, i) => (
            <div key={`e${i}`} className="tech-block" style={{ background: "#4caf50" }} />
          ))}
          {Array.from({ length: state.techStatus.emerging }).map((_, i) => (
            <div key={`m${i}`} className="tech-block" style={{ background: "#ff9800" }} />
          ))}
          {Array.from({ length: state.techStatus.scifi }).map((_, i) => (
            <div key={`s${i}`} className="tech-block" style={{ background: "#f44336" }} />
          ))}
        </div>
      </div>

      {/* Capability Bars */}
      <div className="dashboard-widget" style={{ borderTop: "1px solid #ddd", paddingTop: "0.5rem" }}>
        <div style={{ fontSize: "0.7em", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.4rem", color: "#666" }}>
          Capability Levels
        </div>
        {capEntries.map(([key, value]) => (
          <div key={key} style={{ marginBottom: "0.3rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7em", marginBottom: "2px" }}>
              <span style={{ textTransform: "capitalize" }}>{key}</span>
              <span>{value}%</span>
            </div>
            <div style={{ height: "6px", background: "#e0e0d8", borderRadius: "2px" }}>
              <div
                className="meter-bar"
                style={{
                  width: `${value}%`,
                  background: capabilityColors[key],
                  height: "100%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
