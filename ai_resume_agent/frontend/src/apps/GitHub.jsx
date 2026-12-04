export default function GitHub() {
  return (
    <div>
      <h2>GitHub Profile</h2>

      <p>
        Explore my repositories and projects.
      </p>

      <button
        onClick={() =>
          window.open(
            "https://github.com/Hardik6511",
            "_blank"
          )
        }
      >
        Open GitHub
      </button>
    </div>
  );
}