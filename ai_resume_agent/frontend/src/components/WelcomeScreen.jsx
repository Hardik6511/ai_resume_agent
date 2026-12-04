export default function WelcomeScreen({
  onEnter
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        zIndex: 99999
      }}
    >

      <h1
        style={{
          fontSize: "70px",
          marginBottom: "10px"
        }}
      >
        Kartikey OS
      </h1>

      <p
        style={{
          fontSize: "18px",
          opacity: 0.8,
          marginBottom: "30px"
        }}
      >
        AI Engineer Portfolio Experience
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          width: "250px"
        }}
      >

        <button
          onClick={onEnter}
          style={btnStyle}
        >
          🤖 Enter System
        </button>

        <button
          style={btnStyle}
        >
          📄 Resume
        </button>

        <button
          style={btnStyle}
        >
          📂 Projects
        </button>

        <button
          style={btnStyle}
        >
          💼 Hire Me
        </button>

      </div>

    </div>
  );
}

const btnStyle = {
  padding: "14px",
  border: "none",
  borderRadius: "12px",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontSize: "16px"
};