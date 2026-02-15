export default function OverallConclusion() {
  return (
    <section id="conclusion" style={{ marginTop: "3rem", scrollMarginTop: "30px" }}>
      <h2>Overall Conclusion</h2>

      <p>
        The AI-2027 report is a remarkable piece of forecasting, accurately identifying many of the key trends and
        dynamics that are shaping the development of AI in the mid-2020s. Its central thesis — that we are in the
        midst of a rapid and transformative technological revolution — is undeniable. However, the report's timeline
        is consistently <strong>aggressive</strong>, and its predictions about the specific capabilities of AI systems
        often outpace the reality of early 2026.
      </p>

      <p>
        The report is at its strongest when it is describing the social, political, and economic <em>reactions</em> to
        AI. Its predictions about the stock market boom, the geopolitical arms race, and the public anxiety are all
        broadly accurate. It is on weaker ground when it is making specific predictions about technological
        breakthroughs and the precise timing of AGI.
      </p>

      <details>
        <summary>Scorecard: How Did the AI-2027 Report Perform?</summary>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Score</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compute Scaling Trends</td>
              <td><span className="verdict-badge verdict-accurate">Broadly Accurate</span></td>
              <td>Correctly predicted massive datacenter buildout, though power is the new bottleneck.</td>
            </tr>
            <tr>
              <td>AI Agent Capabilities</td>
              <td><span className="verdict-badge verdict-mixed">Mixed</span></td>
              <td>Underestimated coding agents, overestimated consumer agents.</td>
            </tr>
            <tr>
              <td>AI for AI R&D</td>
              <td><span className="verdict-badge verdict-accurate">Broadly Accurate</span></td>
              <td>The recursive feedback loop is the key dynamic of 2026.</td>
            </tr>
            <tr>
              <td>US-China Competition</td>
              <td><span className="verdict-badge verdict-mixed">Mixed</span></td>
              <td>Correct on the arms race, but underestimated China's resilience.</td>
            </tr>
            <tr>
              <td>Job Market Impact</td>
              <td><span className="verdict-badge verdict-optimistic">Too Optimistic</span></td>
              <td>Overestimated the speed of job displacement.</td>
            </tr>
            <tr>
              <td>Alignment Challenges</td>
              <td><span className="verdict-badge verdict-accurate">Broadly Accurate</span></td>
              <td>Accurately captured the core unsolved problems.</td>
            </tr>
            <tr>
              <td>Government Response</td>
              <td><span className="verdict-badge verdict-plausible">Plausible</span></td>
              <td>Realistic dynamics, but government may act sooner.</td>
            </tr>
            <tr>
              <td>AGI Timeline</td>
              <td><span className="verdict-badge verdict-optimistic">Too Optimistic</span></td>
              <td>Expert median has shifted to 2031–2033, not 2027.</td>
            </tr>
            <tr>
              <td>Recursive Self-Improvement</td>
              <td><span className="verdict-badge verdict-optimistic">Speculative</span></td>
              <td>Theoretical concept, not yet demonstrated in practice.</td>
            </tr>
          </tbody>
        </table>
      </details>

      <p>
        Ultimately, the AI-2027 report should be read not as a literal prediction of the future, but as a powerful
        and thought-provoking scenario that illuminates the immense challenges and opportunities of the AI revolution.
        It is a call to action, urging us to think deeply about the future we are creating and to take the necessary
        steps to ensure that it is a future we want to live in.
      </p>
    </section>
  );
}
