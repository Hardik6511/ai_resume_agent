export default function Resume() {
  return (
    <div>
      <div style={{ marginBottom: "15px" }}>
        <a href="/resume/my_resume.pdf" download>
          <button>Download Resume</button>
        </a>
      </div>

      <iframe
        src="/resume/my_resume.pdf"
        width="100%"
        height="600"
        title="Resume"
      />
    </div>
  );
}