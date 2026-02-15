import { useEffect, useState, useCallback, useRef } from "react";
import Header from "@/components/Header";
import SectionNav from "@/components/SectionNav";
import Dashboard from "@/components/Dashboard";
import RightNav from "@/components/RightNav";
import TimelineSectionComponent from "@/components/TimelineSection";
import ExpertTimeline from "@/components/ExpertTimeline";
import ChooseEnding from "@/components/ChooseEnding";
import OverallConclusion from "@/components/OverallConclusion";
import Footer from "@/components/Footer";
import { timelineSections } from "@/data/timelineData";

export default function Home() {
  const [activeSection, setActiveSection] = useState(timelineSections[0].id);
  const [progress, setProgress] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setProgress(scrollPercent);

    // Find active section
    let currentSection = timelineSections[0].id;
    for (const section of timelineSections) {
      const el = document.getElementById(section.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          currentSection = section.id;
        }
      }
    }
    setActiveSection(currentSection);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const activeDashboard = timelineSections.find(s => s.id === activeSection)?.dashboard || timelineSections[0].dashboard;

  return (
    <>
      {/* Progress bar (right edge) */}
      <div style={{
        position: "fixed",
        top: "10px",
        right: "7px",
        width: "1.5px",
        height: "calc(100vh - 20px)",
        background: "#e0e0d8",
        zIndex: 9999,
      }}>
        <div style={{
          width: "100%",
          height: `${progress}%`,
          background: "#111",
          transition: "height 0.1s ease-out",
        }} />
      </div>

      {/* Right-side table of contents */}
      <RightNav activeSection={activeSection} progress={progress} />

      {/* Main grid layout */}
      <div ref={mainRef} className="main-grid">
        {/* Header */}
        <Header />

        {/* Left sidebar navigation */}
        <SectionNav activeSection={activeSection} progress={progress} />

        {/* Main content */}
        <div className="content-area">
          {timelineSections.map((section) => (
            <TimelineSectionComponent key={section.id} section={section} />
          ))}

          <OverallConclusion />
          <ExpertTimeline />
          <ChooseEnding />
          <Footer />
        </div>

        {/* Dashboard sidebar */}
        <Dashboard state={activeDashboard} />
      </div>
    </>
  );
}
