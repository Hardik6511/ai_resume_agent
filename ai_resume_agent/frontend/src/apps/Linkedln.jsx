export default function LinkedIn() {
  return (
    <div>
      <h2>LinkedIn Profile</h2>

      <button
        onClick={() =>
          window.open(
            "YOUR_LINKEDIN_URL",
            "_blank"
          )
        }
      >
        Open LinkedIn
      </button>
    </div>
  );
}