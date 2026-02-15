import { expertAdjustedTimeline } from "@/data/timelineData";

export default function ExpertTimeline() {
  const confidenceColor = (c: string) => {
    if (c.startsWith("High")) return "#4caf50";
    if (c.startsWith("Medium")) return "#ff9800";
    return "#f44336";
  };

  return (
    <section id="expert-adjusted" style={{ marginTop: "3rem", marginBottom: "3rem", scrollMarginTop: "30px" }}>
      <h2>{expertAdjustedTimeline.title}</h2>
      <p style={{ fontStyle: "italic", color: "#555" }}>{expertAdjustedTimeline.subtitle}</p>

      <table>
        <thead>
          <tr>
            <th>Original AI-2027 Prediction</th>
            <th>Expert-Adjusted Revision</th>
            <th>Confidence</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {expertAdjustedTimeline.adjustments.map((adj, i) => (
            <tr key={i}>
              <td style={{ textDecoration: "line-through", color: "#999" }}>{adj.original}</td>
              <td style={{ fontWeight: "bold" }}>{adj.revised}</td>
              <td>
                <span style={{
                  display: "inline-block",
                  padding: "0.15em 0.5em",
                  borderRadius: "3px",
                  fontSize: "0.85em",
                  fontFamily: "'Gill Sans', 'Gill Sans MT', Calibri, sans-serif",
                  fontWeight: "bold",
                  background: `${confidenceColor(adj.confidence)}22`,
                  color: confidenceColor(adj.confidence),
                }}>
                  {adj.confidence}
                </span>
              </td>
              <td style={{ fontSize: "0.85em", color: "#666" }}>{adj.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
