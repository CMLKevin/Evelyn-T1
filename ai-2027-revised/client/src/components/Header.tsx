import { useState } from "react";

export default function Header() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const tabs = [
    {
      id: "what",
      label: "What is this?",
      content: "This is a superforecasting evaluation and expert-adjusted timeline of the AI-2027 scenario forecast. We analyzed every section of the original AI-2027 report, conducted rigorous research using Q1–Q2 2026 sources, and produced a paragraph-by-paragraph assessment of the report's predictions. We then constructed an alternate timeline adjusted to expert forecasts from multiple domains: science, coding, white-collar jobs, global competition, METR benchmarks, SOTA releases, and new agentic harnesses."
    },
    {
      id: "how",
      label: "How did we evaluate it?",
      content: "Our evaluation follows superforecasting methodology: we decomposed each prediction into specific, measurable claims; gathered the most recent evidence from Q1 2026 sources including developer blogs, benchmark data, industry reports, and expert surveys; assessed each claim against the evidence; and assigned a verdict (Broadly Accurate, Mixed, Too Optimistic, Plausible, or Speculative). We drew on sources including SWE-bench, METR, Metaculus, Goldman Sachs, Deloitte, Epoch AI, and the International Federation of Robotics."
    },
    {
      id: "why",
      label: "Why is it valuable?",
      content: "The AI-2027 report was a landmark attempt to make concrete, falsifiable predictions about the future of AI. By evaluating it against the latest evidence, we can learn which predictions have held up, which have not, and why. This helps calibrate our expectations for the future and identify the areas where the most uncertainty remains. Our expert-adjusted timeline provides a more balanced and evidence-based view of the likely trajectory of AI development."
    },
    {
      id: "who",
      label: "Who are we?",
      content: "This evaluation was produced by an AI research analyst using superforecasting methodology. It draws on the work of hundreds of researchers, developers, and analysts whose work is cited throughout. The evaluation is intended to be a living document, updated as new evidence becomes available."
    }
  ];

  return (
    <header className="header-area" style={{ paddingTop: "2rem" }}>
      {/* Top nav */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "1.5rem",
        flexWrap: "wrap",
        gap: "0.5rem"
      }}>
        <div style={{ fontSize: "1.2em", fontWeight: "bold", fontFamily: "et-book, Palatino, Georgia, serif" }}>
          AI 2027 <span style={{ color: "#d32f2f" }}>Revised</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.9em" }}>
          <a href="#" style={{ textDecoration: "none", color: "#555" }}>Summary</a>
          <a href="#expert-adjusted" style={{ textDecoration: "none", color: "#555" }}>Expert Timeline</a>
          <a href="#about" style={{ textDecoration: "none", color: "#555" }}>About</a>
        </div>
      </nav>

      {/* Hero Image */}
      <figure style={{ margin: "0 0 1.5rem 0" }}>
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/ftMSGrXXeUpStSKzMKGGPg/sandbox/QrBNJxCcBWXfUdhUz7bEVG-img-1_1771185348000_na1fn_aGVyby1hYnN0cmFjdC1haQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZnRNU0dyWFhlVXBTdFNLek1LR0dQZy9zYW5kYm94L1FyQk5KeENjQldYZlVkaFV6N2JFVkctaW1nLTFfMTc3MTE4NTM0ODAwMF9uYTFmbl9hR1Z5YnkxaFluTjBjbUZqZEMxaGFRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PWZnZQc0thQDFr2ufYaiCBCun9sJw4stnK3xDAMCfEZ-nCVqYPvOSAV6M7~JF8Z93SvygYMg5CTWVxNFE0GAD3KAeZ0NMo8EoP~IrOthISKFok2ngzQgb98z5OYJAWF49VQF8-083O6gRaA~ax5E7FtV-P8oOJ5VEjwb1mzIlwFIu2CJENh3Vv7kXZFH~IKNu6IWviz35erbERFlDmI3OSI2W647rHe7~WFpLr45mYoFJsyzeeUCcQ0pyAWs4w0HQ5aQonhUcEJoLkfU8h0Q19gvn2yroRLHscWEMu9a3oZS8hH1Ps5aBpvaqQ7h1qGznSj45XW0m7I8RWdRkPF6wA__"
          alt="Abstract neural network diagram representing AI intelligence growth"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
        <figcaption style={{ fontSize: "0.8em", color: "#888", marginTop: "0.3rem", fontStyle: "italic" }}>
          Figure 1. The branching pathways of artificial intelligence development
        </figcaption>
      </figure>

      {/* Title */}
      <h1 style={{ fontSize: "2.5rem", lineHeight: "1.15", marginBottom: "0.5rem" }}>
        AI 2027 Revised: An Expert-Adjusted Forecast
      </h1>

      {/* Subtitle */}
      <p style={{ fontSize: "1.1em", color: "#444", fontStyle: "italic", marginBottom: "1.5rem" }}>
        A superforecasting evaluation of the AI-2027 scenario, adjusted to expert forecasts from science, coding, white-collar jobs, global competition, METR benchmarks, SOTA releases, and agentic harnesses.
      </p>

      {/* Epigraph */}
      <blockquote style={{ borderLeft: "3px solid #999", paddingLeft: "1.5em", margin: "1.5em 0", fontStyle: "italic", color: "#333" }}>
        "We predict that the impact of superhuman AI over the next decade will be enormous, exceeding that of the Industrial Revolution."
        <br />
        <span style={{ fontStyle: "normal", fontSize: "0.9em", color: "#666" }}>— AI-2027 Report, April 2025</span>
      </blockquote>

      <p>
        The AI-2027 report, published in April 2025, presented a detailed and provocative scenario for the future of artificial intelligence. This document provides a comprehensive, paragraph-by-paragraph superforecasting evaluation, rigorously researched and updated with the latest information from Q1 2026. We aim to provide a balanced and evidence-based assessment, highlighting where reality has aligned with, diverged from, or surpassed the original forecast.
      </p>

      <p style={{ fontSize: "0.9em", color: "#666" }}>
        (Added February 2026: Our evaluation reflects the state of AI as of Q1 2026. Expert forecasts for AGI have shifted toward longer timelines, with a median estimate of 2031–2033 on Metaculus, a significant change from the more optimistic predictions of early 2025.)
      </p>

      {/* Timeline divergence image */}
      <figure style={{ margin: "1.5rem 0" }}>
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/ftMSGrXXeUpStSKzMKGGPg/sandbox/QrBNJxCcBWXfUdhUz7bEVG-img-2_1771185357000_na1fn_dGltZWxpbmUtZGl2ZXJnZW5jZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZnRNU0dyWFhlVXBTdFNLek1LR0dQZy9zYW5kYm94L1FyQk5KeENjQldYZlVkaFV6N2JFVkctaW1nLTJfMTc3MTE4NTM1NzAwMF9uYTFmbl9kR2x0Wld4cGJtVXRaR2wyWlhKblpXNWpaUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bFGwDgdnUix7VEUH8zw6B92GANUO6Z5QyPMeiFOeNhWYvK6iEWZ6btf30036C1aU19oex4q5b-MzowLAwpWk60rqD4B7gFQUWUJj56guLmPuctgENmsAuBtXHhcLKyWk0s1xdRSMDRckKjAzKycxxblWrsMNhVk~D1g1LekN7GvYSKYuEi0sZ-Yssko0ulznxHgGP4q1OO5fffanKmdHMBBgs5rGqfrHWQlPSFlu011oQ3nd5C~Lr9TTYj97q0FHlbOEwNN5gSZzJ0eI8P7cUwfxs3F~Ii66h63PP60ESMpFtvbuSrGN0YAD5L-GCjmBuG-uze-4~zPtJsrXn~L6-g__"
          alt="Two diverging timeline paths showing original predictions vs expert-adjusted reality"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
        <figcaption style={{ fontSize: "0.8em", color: "#888", marginTop: "0.3rem", fontStyle: "italic" }}>
          Figure 2. The divergence between AI-2027's original predictions (black) and expert-adjusted reality (red)
        </figcaption>
      </figure>

      {/* Tab section */}
      <div className="tab-container" style={{ marginTop: "1.5rem" }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(activeTab === tab.id ? null : tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab && (
        <div style={{
          padding: "1em",
          background: "#f5f5e8",
          borderRadius: "0 0 4px 4px",
          marginBottom: "1.5em",
          fontSize: "0.95em",
          lineHeight: "1.6",
          borderLeft: "1px solid #ddd",
          borderRight: "1px solid #ddd",
          borderBottom: "1px solid #ddd",
        }}>
          {tabs.find(t => t.id === activeTab)?.content}
        </div>
      )}

      {/* Publication info */}
      <div style={{
        display: "flex",
        gap: "1.5rem",
        fontSize: "0.85em",
        color: "#666",
        marginTop: "1rem",
        marginBottom: "2rem",
        flexWrap: "wrap"
      }}>
        <span>Published February 16, 2026</span>
        <span>·</span>
        <a href="#" style={{ color: "#666" }}>PDF</a>
        <span>·</span>
        <span>Based on AI-2027.com</span>
      </div>
    </header>
  );
}
