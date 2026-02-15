import { timelineSections } from "@/data/timelineData";

interface RightNavProps {
  activeSection: string;
  progress: number;
}

export default function RightNav({ activeSection, progress }: RightNavProps) {
  return (
    <nav
      id="table-of-contents"
      style={{
        opacity: Math.min(1, Math.max(0.15, 1 - progress / 150)),
      }}
    >
      <div className="nav-title" style={{ fontSize: "0.85em", color: "#111", marginBottom: "0.3rem" }}>
        AI 2027 Revised
      </div>
      {timelineSections.map((section) => {
        const isActive = section.id === activeSection;
        const idx = timelineSections.findIndex(s => s.id === activeSection);
        const sIdx = timelineSections.indexOf(section);
        const isPast = idx >= sIdx;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            style={{
              fontSize: "0.65em",
              color: isActive ? "#111" : isPast ? "#555" : "#bbb",
              fontWeight: isActive ? "bold" : "normal",
              transition: "all 0.2s ease",
              lineHeight: "1.4",
            }}
          >
            {section.date}
          </a>
        );
      })}
      <a
        href="#expert-adjusted"
        style={{
          fontSize: "0.65em",
          color: "#555",
          lineHeight: "1.4",
        }}
      >
        Expert Timeline
      </a>
      <a
        href="#endings"
        style={{
          fontSize: "0.65em",
          color: "#555",
          lineHeight: "1.4",
        }}
      >
        Endings
      </a>
    </nav>
  );
}
