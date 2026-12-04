export default function ThemeToggle({
  dark,
  setDark,
}) {
  return (
    <button
      onClick={() =>
        setDark(!dark)
      }
      style={{
        padding: "8px 12px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
      }}
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}