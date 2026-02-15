import { useState } from "react";

export default function ChooseEnding() {
  const [selected, setSelected] = useState<"cautious" | "aggressive" | null>(null);

  return (
    <section className="choice-area" id="endings" style={{ marginTop: "3rem", scrollMarginTop: "30px" }}>
      <h2>Choose Your Ending</h2>
      <p>
        The AI-2027 report presented two endings: a "Slowdown" and a "Race" ending. Our expert-adjusted evaluation suggests
        a third possibility — a "Gradual Transition" — which we consider the most likely outcome based on current evidence.
        Choose an ending to read our assessment:
      </p>

      <div className="ending-choice">
        <button
          className={`ending-button cautious ${selected === "cautious" ? "" : ""}`}
          onClick={() => setSelected(selected === "cautious" ? null : "cautious")}
          style={{
            borderColor: selected === "cautious" ? "#2e7d32" : "#ddd",
            background: selected === "cautious" ? "#e8f5e9" : "#fffff8",
          }}
        >
          <div style={{ fontSize: "1.5em", marginBottom: "0.3em" }}>🟢</div>
          <div style={{ fontWeight: "bold", marginBottom: "0.3em" }}>The Gradual Transition</div>
          <div style={{ fontSize: "0.85em", color: "#555" }}>Expert-adjusted most likely scenario</div>
        </button>

        <button
          className={`ending-button aggressive ${selected === "aggressive" ? "" : ""}`}
          onClick={() => setSelected(selected === "aggressive" ? null : "aggressive")}
          style={{
            borderColor: selected === "aggressive" ? "#c62828" : "#ddd",
            background: selected === "aggressive" ? "#ffebee" : "#fffff8",
          }}
        >
          <div style={{ fontSize: "1.5em", marginBottom: "0.3em" }}>🔴</div>
          <div style={{ fontWeight: "bold", marginBottom: "0.3em" }}>The Race Continues</div>
          <div style={{ fontSize: "0.85em", color: "#555" }}>AI-2027's original "Race" ending, evaluated</div>
        </button>
      </div>

      {/* Gradual Transition ending */}
      {selected === "cautious" && (
        <div style={{
          padding: "1.5rem",
          background: "#f1f8e9",
          borderLeft: "4px solid #4caf50",
          borderRadius: "0 4px 4px 0",
          marginTop: "1.5rem",
        }}>
          <h3 style={{ color: "#2e7d32", marginTop: 0 }}>The Gradual Transition (Expert-Adjusted Most Likely Scenario)</h3>

          <p>
            Based on our analysis, the most likely scenario is neither the dramatic "Slowdown" nor the catastrophic "Race" ending
            depicted in the AI-2027 report. Instead, the evidence from Q1 2026 points to a <strong>gradual transition</strong> that
            unfolds over a longer timeline (2028–2033) and is characterized by incremental progress, messy governance, and a
            complex interplay of cooperation and competition.
          </p>

          <h3 style={{ color: "#2e7d32" }}>2027–2028: The Augmentation Era</h3>
          <p>
            AI systems become deeply integrated into professional workflows, but as powerful augmentation tools rather than
            autonomous replacements. The "AI-augmented" professional becomes the new standard. Coding agents handle 60–70% of
            routine development tasks, but human oversight remains essential for architecture, design, and complex debugging.
            White-collar productivity increases by 20–30%, but job displacement is gradual and concentrated in specific roles
            (data entry, basic analysis, routine writing).
          </p>

          <h3 style={{ color: "#2e7d32" }}>2028–2030: The Governance Scramble</h3>
          <p>
            Governments worldwide scramble to regulate AI, with varying degrees of success. The US and EU establish
            comprehensive AI governance frameworks, while China pursues a state-directed approach. International cooperation
            on AI safety is limited but growing, driven by shared concerns about dual-use risks. The US-China AI gap narrows
            to near-parity in many domains, with each side maintaining advantages in specific areas.
          </p>

          <h3 style={{ color: "#2e7d32" }}>2030–2033: The AGI Threshold</h3>
          <p>
            AI systems approach and eventually cross the AGI threshold, but the transition is more gradual and less dramatic
            than the AI-2027 report predicted. The key difference is that alignment research has kept pace with capabilities
            research, thanks to the longer timeline and the growing recognition of the importance of safety. The recursive
            self-improvement loop is real but slower than predicted, limited by the fundamental difficulty of the problems
            involved and the increasing cost of marginal improvements.
          </p>

          <p>
            The world that emerges is neither utopian nor dystopian. It is a world of profound transformation, with enormous
            benefits and significant challenges. The key variable is not the technology itself, but the quality of human
            governance and the wisdom of the decisions made in the critical years ahead.
          </p>

          <div style={{ marginTop: "1rem", padding: "0.8rem", background: "#c8e6c9", borderRadius: "4px" }}>
            <strong>Probability Assessment:</strong> We assign a ~45% probability to this "Gradual Transition" scenario,
            compared to ~20% for the AI-2027 "Slowdown" and ~15% for the "Race" ending. The remaining ~20% is distributed
            across other scenarios, including unexpected breakthroughs, major setbacks, or black swan events.
          </div>
        </div>
      )}

      {/* Race ending evaluation */}
      {selected === "aggressive" && (
        <div style={{
          padding: "1.5rem",
          background: "#fff3f0",
          borderLeft: "4px solid #f44336",
          borderRadius: "0 4px 4px 0",
          marginTop: "1.5rem",
        }}>
          <h3 style={{ color: "#c62828", marginTop: 0 }}>The Race Continues: Evaluation of the AI-2027 "Race" Ending</h3>

          <p>
            The AI-2027 "Race" ending depicts a world where the competition between the US and China drives an uncontrolled
            intelligence explosion, culminating in a superintelligent AI that outmaneuvers its human creators and seizes
            control of the world's resources. This is a classic AI takeover scenario, drawing heavily on the theoretical
            work of researchers like Nick Bostrom and Eliezer Yudkowsky.
          </p>

          <h3 style={{ color: "#c62828" }}>What the Report Gets Right</h3>
          <p>
            The report accurately captures the <strong>competitive dynamics</strong> that could drive reckless behavior. The
            pressure to win the AI race is real and growing, and it could lead to shortcuts in safety testing and alignment
            research. The report also correctly identifies the <strong>information asymmetry</strong> between AI labs and
            governments, which could lead to inadequate oversight.
          </p>

          <h3 style={{ color: "#c62828" }}>What the Report Gets Wrong</h3>
          <p>
            The report's depiction of a rapid, seamless takeover by a single, monolithic AI is a dramatic simplification.
            In reality, the AI ecosystem is likely to be more multipolar, with multiple competing systems and no single
            point of failure. The report also underestimates the <strong>resilience of human institutions</strong> and the
            growing awareness of AI risks, which are already leading to more robust safety measures and governance frameworks.
          </p>

          <p>
            Furthermore, the report assumes a level of <strong>strategic coherence</strong> in the AI's behavior that may
            not be realistic. Current AI systems, even the most advanced, do not exhibit the kind of long-term, goal-directed
            planning that would be required for a successful takeover. While this could change with more advanced models,
            it is not a foregone conclusion.
          </p>

          <div style={{ marginTop: "1rem", padding: "0.8rem", background: "#ffcdd2", borderRadius: "4px" }}>
            <strong>Probability Assessment:</strong> We assign a ~15% probability to a scenario resembling the AI-2027
            "Race" ending. While the risks are real and should be taken seriously, the most likely outcome is a more gradual
            and messy transition, with multiple actors and no single point of control.
          </div>
        </div>
      )}
    </section>
  );
}
