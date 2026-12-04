export default function Projects() {
  const projects = [
    {
      title: "AI Resume Agent",
      description:
        "AI chatbot that answers questions based on my resume.",
      tech: "FastAPI, Groq, React"
    },
    {
      title: "Portfolio OS",
      description:
        "MacOS inspired interactive portfolio experience.",
      tech: "React, Framer Motion"
    }
  ];

  return (
    <div>
      <h2>My Projects</h2>

      {projects.map((project, index) => (
        <div
          key={index}
          style={{
            padding: "15px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
          }}
        >
          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <strong>
            Tech Stack:
          </strong>{" "}
          {project.tech}
        </div>
      ))}
    </div>
  );
}