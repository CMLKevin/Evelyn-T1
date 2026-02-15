import { timelineSections } from "@/data/timelineData";

interface SectionNavProps {
  activeSection: string;
  progress: number;
}

export default function SectionNav({ activeSection, progress }: SectionNavProps) {
  const totalSections = timelineSections.length;

  return (
    <nav className="section-nav" style={{ left: "8px", top: "8px" }}>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", paddingBottom: "26px" }}>
        <svg
          width="130"
          style={{ height: "calc(100vh - 4px)", opacity: 1 }}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Progress line */}
          <line x1="3" y1="8" x2="3" y2="98%" stroke="#e0e0d8" strokeWidth="2" />
          <line
            x1="3" y1="8" x2="3"
            y2={`${Math.max(2, progress)}%`}
            stroke="#111"
            strokeWidth="2"
            style={{ transition: "y2 0.3s ease" }}
          />

          {/* Section dots and labels */}
          {timelineSections.map((section, i) => {
            const yPercent = (i / (totalSections - 1)) * 92 + 4;
            const isActive = section.id === activeSection;
            const isPast = timelineSections.findIndex(s => s.id === activeSection) >= i;

            return (
              <g key={section.id}>
                <a href={`#${section.id}`}>
                  <circle
                    cx="3"
                    cy={`${yPercent}%`}
                    r={isActive ? 5 : 3}
                    fill={isPast ? "#111" : "#ccc"}
                    style={{ transition: "all 0.3s ease" }}
                  />
                  {isActive && (
                    <circle
                      cx="3"
                      cy={`${yPercent}%`}
                      r="8"
                      fill="none"
                      stroke="#111"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  )}
                  <text
                    x="14"
                    y={`${yPercent}%`}
                    dominantBaseline="middle"
                    fontSize="10"
                    fontFamily="et-book, Palatino, Georgia, serif"
                    fontWeight={isActive ? "bold" : "normal"}
                    fill={isPast ? "#111" : "#999"}
                    style={{ transition: "all 0.3s ease" }}
                  >
                    {section.date}
                  </text>
                </a>
              </g>
            );
          })}
        </svg>
      </div>
    </nav>
  );
}
