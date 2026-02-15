import { type TimelineSection } from "@/data/timelineData";

interface TimelineSectionProps {
  section: TimelineSection;
}

export default function TimelineSectionComponent({ section }: TimelineSectionProps) {
  return (
    <section id={section.id} style={{ marginBottom: "3rem", scrollMarginTop: "30px" }}>
      <h2>{section.date}: {section.title}</h2>

      {/* Verdict Badge */}
      <div style={{ marginBottom: "1rem" }}>
        <span className={`verdict-badge ${section.verdictClass}`}>
          {section.verdict}
        </span>
      </div>

      {/* Section Image */}
      {section.image && (
        <figure style={{ margin: "1rem 0 1.5rem 0" }}>
          <img
            src={section.image.src}
            alt={section.image.alt}
            style={{ width: "100%", height: "auto", display: "block" }}
            loading="lazy"
          />
          <figcaption style={{ fontSize: "0.8em", color: "#888", marginTop: "0.3rem", fontStyle: "italic" }}>
            {section.image.caption}
          </figcaption>
        </figure>
      )}

      {/* Content paragraphs */}
      {section.content.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      {/* Comparison Table */}
      {section.keyTable && section.keyTable.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>AI-2027 Prediction</th>
              <th>Reality (Q1 2026)</th>
            </tr>
          </thead>
          <tbody>
            {section.keyTable.map((row, i) => (
              <tr key={i}>
                <td style={{ fontWeight: "bold" }}>{row.feature}</td>
                <td>{row.prediction}</td>
                <td>{row.reality}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Footnotes */}
      {section.footnotes && section.footnotes.length > 0 && (
        <div style={{ marginTop: "1rem", fontSize: "0.85em", color: "#555", borderTop: "1px solid #eee", paddingTop: "0.5rem" }}>
          {section.footnotes.map((fn) => (
            <div key={fn.id} style={{ marginBottom: "0.3rem" }}>
              <sup><a id={`fn-${fn.id}`}>{fn.id}</a></sup> {fn.text}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
