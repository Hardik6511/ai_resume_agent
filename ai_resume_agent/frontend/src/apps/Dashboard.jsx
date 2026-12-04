import { useEffect, useState } from "react";

export default function Dashboard({ onOpenApp }) {
  const [resumeData, setResumeData] = useState(null);

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL || "";
    fetch(`${baseUrl}/api/v1/resume`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setResumeData(data);
      })
      .catch(() => {});
  }, []);

  const stats = [
    {
      title: "Projects",
      value: resumeData?.projects?.length
        ? `${resumeData.projects.length}+`
        : "5+",
      icon: "📁",
      subtitle: "Full-Stack & AI Agents",
    },
    {
      title: "Certificates",
      value: resumeData?.certifications?.length
        ? `${resumeData.certifications.length}+`
        : "10+",
      icon: "🏆",
      subtitle: "Cloud, DSA & Web Dev",
    },
    {
      title: "Skills",
      value: resumeData?.skills?.length
        ? `${resumeData.skills.length}+`
        : "15+",
      icon: "⚡",
      subtitle: "Java, Python, React, FastAPI",
    },
    {
      title: "Experience",
      value: resumeData?.total_experience_years
        ? `${resumeData.total_experience_years} Yrs`
        : "AI & Web",
      icon: "🚀",
      subtitle: "Production-Ready Builds",
    },
  ];

  const skillsList = resumeData?.skills?.length
    ? resumeData.skills.slice(0, 14)
    : [
        "Java",
        "Python",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Groq LLM",
        "REST APIs",
        "DSA",
        "Git & GitHub",
      ];

  return (
    <div style={{ color: "#0f172a", padding: "4px" }}>
      {/* Hero Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "20px",
          marginBottom: "18px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <div style={{ fontSize: "12px", opacity: 0.8, letterSpacing: "0.5px" }}>
            CANDIDATE OVERVIEW
          </div>
          <h2 style={{ margin: "4px 0", fontSize: "22px" }}>
            {resumeData?.name || "Kartikey"} — AI & Full-Stack Engineer
          </h2>
          <div style={{ fontSize: "13px", opacity: 0.9 }}>
            Building intelligent agentic workflows & interactive web systems
          </div>
        </div>

        <span
          style={{
            background: "rgba(34, 197, 94, 0.2)",
            border: "1px solid rgba(34, 197, 94, 0.5)",
            color: "#86efac",
            padding: "6px 12px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          ● Available for Opportunities
        </span>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "14px",
          marginBottom: "18px",
        }}
      >
        {stats.map((item) => (
          <div
            key={item.title}
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "16px",
              boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#64748b" }}>
                {item.title}
              </span>
              <span style={{ fontSize: "20px" }}>{item.icon}</span>
            </div>
            <div style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>
              {item.value}
            </div>
            <div style={{ fontSize: "12px", color: "#475569", marginTop: "4px" }}>
              {item.subtitle}
            </div>
          </div>
        ))}
      </div>

      {/* Core Tech Stack */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "16px",
          marginBottom: "18px",
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: "10px", fontSize: "14px" }}>
          ⚡ Core Technologies
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {skillsList.map((skill) => (
            <span
              key={skill}
              style={{
                padding: "5px 11px",
                borderRadius: "999px",
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                color: "#1d4ed8",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      {onOpenApp && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <button
            type="button"
            onClick={() => onOpenApp("chat")}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            🤖 Ask AI About Me
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("resume")}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            📄 View Resume
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("hire")}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            🤝 Send Job Offer
          </button>
        </div>
      )}
    </div>
  );
}