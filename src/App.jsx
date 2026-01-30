import { useState } from "react";
import "./App.css";

export default function App() {
  // Projects state
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Agency Website",
      category: "Web Development",
      description: "A modern website built for a creative agency.",
      link: "https://example.com",
    },
    {
      id: 2,
      title: "Portfolio Design",
      category: "UI/UX",
      description: "A clean and responsive portfolio design.",
      link: "https://example.com",
    },
    {
      id: 3,
      title: "Brand Identity",
      category: "Branding",
      description: "Complete branding package including logo and colors.",
      link: "https://example.com",
    },
  ]);

  // Search state
  const [searchText, setSearchText] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const text = searchText.toLowerCase();
    return (
      project.title.toLowerCase().includes(text) ||
      project.category.toLowerCase().includes(text) ||
      project.description.toLowerCase().includes(text)
    );
  });

  // Add project
  function handleAddProject(e) {
    e.preventDefault();

    if (!title || !category || !description) {
      alert("Please fill in all required fields.");
      return;
    }

    const newProject = {
      id: Date.now(),
      title,
      category,
      description,
      link: link || "https://example.com",
    };

    setProjects([newProject, ...projects]);

    // Clear form
    setTitle("");
    setCategory("");
    setDescription("");
    setLink("");
  }

  // Delete project
  function handleDeleteProject(id) {
    setProjects(projects.filter((p) => p.id !== id));
  }

  return (
    <div className="page">
      {/* Header */}
      <header className="header">
        <h1 className="logo">Creative Portfolio</h1>
        <p className="subtitle">
          A simple React Single Page Application for showcasing projects.
        </p>
      </header>

      <main className="container">
        {/* Search */}
        <section className="card">
          <h2 className="cardTitle">Search Projects</h2>
          <input
            className="input"
            type="text"
            placeholder="Search projects..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </section>

        {/* Add project */}
        <section className="card">
          <h2 className="cardTitle">Add New Project</h2>

          <form onSubmit={handleAddProject}>
            <input
              className="input"
              type="text"
              placeholder="Project Title (required)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              className="input"
              type="text"
              placeholder="Category (required)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <textarea
              className="input textarea"
              placeholder="Description (required)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              className="input"
              type="text"
              placeholder="Project Link (optional)"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />

            <button className="button" type="submit">
              Add Project
            </button>
          </form>
        </section>

        {/* Project list */}
        <section>
          <h2 className="sectionTitle">Projects</h2>

          {filteredProjects.length === 0 ? (
            <p>No projects found.</p>
          ) : (
            <div className="grid">
              {filteredProjects.map((project) => (
                <div key={project.id} className="projectCard">
                  <h3>{project.title}</h3>
                  <p>
                    <strong>Category:</strong> {project.category}
                  </p>
                  <p>{project.description}</p>

                  <div className="projectActions">
                    <a
                      className="linkButton"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View
                    </a>

                    <button
                      className="dangerButton"
                      onClick={() => handleDeleteProject(project.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Built with React • SPA • State & Props</p>
      </footer>
    </div>
  );
}
