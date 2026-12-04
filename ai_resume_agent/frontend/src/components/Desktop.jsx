import { useEffect, useState } from "react";

import HireMe from "../apps/HireMe";
import IntroScreen from "./IntroScreen";
import WelcomeScreen from "./WelcomeScreen";
import Window from "./Window";
import Dock from "./Dock";
import TopBar from "./TopBar";
import ThemeToggle from "./ThemeToggle";

import AIChat from "../apps/AIChat";
import Gallery from "../apps/Gallery";
import Resume from "../apps/Resume";
import Mail from "../apps/Mail";
import Messages from "../apps/Messages";
import Projects from "../apps/Projects";
import Dashboard from "../apps/Dashboard";

export default function Desktop() {
  const [activeApp, setActiveApp] = useState(null);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [dark, setDark] = useState(false);

  const desktopApps = [
    { id: "dashboard", label: "Dashboard", icon: "/icons/dashboard.png" },
    { id: "chat", label: "AI Assistant", icon: "/icons/ai.png" },
    { id: "projects", label: "Projects", icon: "/icons/projects.png" },
    { id: "resume", label: "Resume", icon: "/icons/resume.png" },
    { id: "gallery", label: "Gallery", icon: "/icons/gallery.png" },
    { id: "mail", label: "Mail", icon: "/icons/mail.png" },
    { id: "messages", label: "Messages", icon: "/icons/messages.png" },
    { id: "hire", label: "Hire Me", icon: "/icons/hire.png" },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && activeApp) {
        setActiveApp(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeApp]);

  if (showIntro) {
    return <IntroScreen onFinish={() => setShowIntro(false)} />;
  }

  if (showWelcome) {
    return <WelcomeScreen onEnter={() => setShowWelcome(false)} />;
  }

  return (
    <div
      onClick={() => setSelectedIcon(null)}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        backgroundImage: "url('/wallpaper/desktop.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#ffffff",
        userSelect: "none",
      }}
    >
      {/* Subtle Dark Mode Tint Without Killing Wallpaper Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: dark
            ? "radial-gradient(circle at top right, rgba(15, 23, 42, 0.35), rgba(2, 6, 23, 0.58))"
            : "rgba(15, 23, 42, 0.08)",
          transition: "background 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Main Content Layer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: "16px 24px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Bar + Theme Toggle */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexShrink: 0,
          }}
        >
          <TopBar dark={dark} />
          <ThemeToggle dark={dark} setDark={setDark} />
        </div>

        {/* Workspace Area */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginTop: "20px",
          }}
        >
          {/* Left: 2-Column Desktop Icons Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 92px)",
              gap: "10px 12px",
            }}
          >
            {desktopApps.map((app) => {
              const isSelected = selectedIcon === app.id;
              const isHovered = hoveredIcon === app.id;

              return (
                <div
                  key={app.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIcon(app.id);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setActiveApp(app.id);
                  }}
                  onMouseEnter={() => setHoveredIcon(app.id)}
                  onMouseLeave={() => setHoveredIcon(null)}
                  style={{
                    cursor: "pointer",
                    width: "92px",
                    boxSizing: "border-box",
                    padding: "8px 6px",
                    borderRadius: "14px",
                    textAlign: "center",
                    background: isSelected
                      ? "rgba(255, 255, 255, 0.24)"
                      : isHovered
                      ? "rgba(255, 255, 255, 0.12)"
                      : "transparent",
                    border: isSelected
                      ? "1px solid rgba(255, 255, 255, 0.45)"
                      : "1px solid transparent",
                    backdropFilter:
                      isSelected || isHovered ? "blur(8px)" : "none",
                    transform: isHovered ? "translateY(-2px)" : "none",
                    transition: "all 0.18s ease",
                  }}
                >
                  <img
                    src={app.icon}
                    alt={app.label}
                    style={{
                      width: "52px",
                      height: "52px",
                      objectFit: "cover",
                      borderRadius: "13px",
                      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.35)",
                      marginBottom: "5px",
                    }}
                  />
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 500,
                      textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                      lineHeight: 1.2,
                    }}
                  >
                    {app.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Glassmorphism Recruiter Quick Widget */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "260px",
              maxWidth: "100%",
              boxSizing: "border-box",
              padding: "16px",
              borderRadius: "18px",
              background: dark
                ? "rgba(2, 6, 23, 0.72)"
                : "rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: dark
                ? "1px solid rgba(148, 163, 184, 0.22)"
                : "1px solid rgba(255, 255, 255, 0.25)",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.28)",
              transition: "all 0.25s ease",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span style={{ fontSize: "12px", fontWeight: 700, opacity: 0.9 }}>
                KARTIKEY OS v3.0
              </span>
              <span
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  background: "rgba(34, 197, 94, 0.25)",
                  color: "#bbf7d0",
                  fontWeight: 600,
                }}
              >
                ● Online
              </span>
            </div>

            <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>
              AI & Full-Stack Portfolio
            </div>
            <div
              style={{
                fontSize: "12px",
                opacity: 0.85,
                lineHeight: 1.45,
                marginBottom: "14px",
              }}
            >
              Double-click any icon or jump straight into the recruiter summary
              & AI assistant.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <button
                type="button"
                onClick={() => setActiveApp("dashboard")}
                style={{
                  padding: "8px 12px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#2563eb",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                📊 Open Recruiter Dashboard
              </button>

              <button
                type="button"
                onClick={() => setActiveApp("chat")}
                style={{
                  padding: "8px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.12)",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                🤖 Chat with AI Resume
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* App Windows */}
      {activeApp === "dashboard" && (
        <Window title="Dashboard" dark={dark} onClose={() => setActiveApp(null)}>
          <Dashboard onOpenApp={setActiveApp} dark={dark} />
        </Window>
      )}

      {activeApp === "chat" && (
        <Window title="AI Assistant" dark={dark} onClose={() => setActiveApp(null)}>
          <AIChat dark={dark} />
        </Window>
      )}

      {activeApp === "gallery" && (
        <Window title="Gallery" dark={dark} onClose={() => setActiveApp(null)}>
          <Gallery dark={dark} />
        </Window>
      )}

      {activeApp === "resume" && (
        <Window title="Resume" dark={dark} onClose={() => setActiveApp(null)}>
          <Resume dark={dark} />
        </Window>
      )}

      {activeApp === "mail" && (
        <Window title="Mail" dark={dark} onClose={() => setActiveApp(null)}>
          <Mail dark={dark} />
        </Window>
      )}

      {activeApp === "messages" && (
        <Window title="Messages" dark={dark} onClose={() => setActiveApp(null)}>
          <Messages dark={dark} />
        </Window>
      )}

      {activeApp === "projects" && (
        <Window title="Projects" dark={dark} onClose={() => setActiveApp(null)}>
          <Projects dark={dark} />
        </Window>
      )}

      {activeApp === "hire" && (
        <Window title="Hire Me" dark={dark} onClose={() => setActiveApp(null)}>
          <HireMe dark={dark} />
        </Window>
      )}

      {/* Footer above Dock */}
      <div
        style={{
          position: "fixed",
          bottom: "80px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "white",
          opacity: 0.85,
          fontSize: "12px",
          letterSpacing: "0.4px",
          textShadow: "0 1px 4px rgba(0,0,0,0.7)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        Built with React • FastAPI • Groq
      </div>

      <Dock setActiveApp={setActiveApp} dark={dark} />
    </div>
  );
}