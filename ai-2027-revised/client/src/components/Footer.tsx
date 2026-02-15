export default function Footer() {
  return (
    <footer id="about" style={{
      gridArea: "cFooter",
      borderTop: "2px solid #111",
      marginTop: "3rem",
      paddingTop: "1.5rem",
      paddingBottom: "3rem",
      fontSize: "0.9em",
      color: "#555",
      lineHeight: "1.6",
    }}>
      <h2 style={{ color: "#111" }}>About This Evaluation</h2>
      <p>
        This superforecasting evaluation was produced in February 2026, analyzing the AI-2027 scenario forecast
        published in April 2025 by Daniel Kokotajlo, Eli Lifland, Thomas Larsen, and Romeo Dean (with rewriting by
        Scott Alexander). Our evaluation draws on the latest available evidence from Q1 2026, including benchmark
        data, industry reports, expert surveys, and developer experiences.
      </p>

      <h3>Methodology</h3>
      <p>
        We followed established superforecasting methodology: decomposing each prediction into specific, measurable
        claims; gathering the most recent evidence; assessing each claim against the evidence; and assigning a
        calibrated verdict. We drew on sources including SWE-bench, METR, Metaculus, Goldman Sachs, Deloitte,
        Epoch AI, the International Federation of Robotics, and numerous first-hand developer blogs and experiences.
      </p>

      <h3>Key Sources</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.85em" }}>
        <div>
          <strong>Benchmarks & Data</strong>
          <ul style={{ paddingLeft: "1.2em", margin: "0.3em 0" }}>
            <li>SWE-bench Leaderboards (Feb 2026)</li>
            <li>METR Benchmark Results (Feb 2026)</li>
            <li>Metaculus AGI Forecast (Feb 2026)</li>
            <li>Epoch AI Compute Trends (Jan 2026)</li>
          </ul>
        </div>
        <div>
          <strong>Industry Reports</strong>
          <ul style={{ paddingLeft: "1.2em", margin: "0.3em 0" }}>
            <li>Goldman Sachs AI Productivity Report (Jan 2026)</li>
            <li>Deloitte AI Compute Analysis (Jan 2026)</li>
            <li>Eurasia Group AI Power Index (Feb 2026)</li>
            <li>IFR World Robotics Report (2025)</li>
          </ul>
        </div>
      </div>

      <h3>Disclaimer</h3>
      <p style={{ fontSize: "0.85em" }}>
        This evaluation represents our best assessment based on available evidence as of February 2026. The future
        of AI is inherently uncertain, and our predictions should be treated as calibrated estimates, not certainties.
        We encourage readers to form their own views and to update their beliefs as new evidence becomes available.
      </p>

      <div style={{ marginTop: "2rem", textAlign: "center", fontSize: "0.8em", color: "#999" }}>
        <p>AI 2027 Revised · A Superforecasting Evaluation · February 2026</p>
        <p>Based on the original <a href="https://ai-2027.com" target="_blank" rel="noopener noreferrer" style={{ color: "#999" }}>AI-2027.com</a> forecast</p>
      </div>
    </footer>
  );
}
