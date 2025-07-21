import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import "../styles/Projects.css";

const projects = [
  {
    title: "Job Fit AI",
    description: "An AI model that evaluates job fit using resumes and job descriptions.",
    tools: ["LLM", "Streamlit", "Pandas"],
    github: "https://github.com/VeerendraInfoshare/JobFit-AI-Resume-Matching-Tool",
    demo: "http://192.168.0.71:8502/",
    members: [
      { name: "Veerendra Medapati", email: "subhash.medapati@infosharesystems.in" },
      { name: "Mahidhar Yarra", email: "mahidhar.yarra@infosharesystems.in" },
      { name: "Saibharathi Chinnaboina", email: "saibharathi.chinnaboina@infosharesystems.in" },
      { name: "Madhavan Kadiyala", email: "madhavan.kadiyala@infosharesystems.in" },
      { name: "Shashank Nallabothu", email: "shashank.nallabothu@infosharesystems.in" },
      { name: "Disha Joshi", email: "disha.joshi@infoshare.com" }
    ]
  },
  {
    title: "ThreatSight AI",
    description: "An AI-powered SOC Analyst Assistant that detects anomalies in server logs.",
    tools: ["TinyLlama", "React", "Isolation Forest", "Autoencoder"],
    github: "https://github.com/VeerendraInfoshare/ThreatSight_AI",
    demo: "http://127.0.0.1:8050/",
    members: [
      { name: "Veerendra Medapati", email: "subhash.medapati@infosharesystems.in" }
    ]
  },
  {
    title: "Sentiment Analysis",
    description: "An AI model that evaluates job fit using resumes and job descriptions.",
    tools: ["LLM", "Streamlit", "Pandas"],
    github: "https://github.com/yourname/demo1",
    demo: "http://192.168.0.71:8501/",
    members: [
      { name: "Mahidhar Yarra", email: "veerendra@infoshare.com" }
    ]
  },
  {
    title: "Demo Project-2",
    description: "An AI model that evaluates job fit using resumes and job descriptions.",
    tools: ["LLM", "Streamlit", "Pandas"],
    github: "https://github.com/yourname/demo2",
    demo: "https://yourdemo.com/demo2",
    members: [
      { name: "Veerendra Subhash", email: "veerendra@infoshare.com" },
      { name: "John Doe", email: "john.doe@infoshare.com" }
    ]
  },
  {
    title: "Demo Project-3",
    description: "An AI model that evaluates job fit using resumes and job descriptions.",
    tools: ["LLM", "Streamlit", "Pandas"],
    github: "https://github.com/yourname/demo2",
    demo: "https://yourdemo.com/demo2",
    members: [
      { name: "Veerendra Subhash", email: "veerendra@infoshare.com" },
      { name: "John Doe", email: "john.doe@infoshare.com" }
    ]
  },
  {
    title: "Demo Project-4",
    description: "An AI model that evaluates job fit using resumes and job descriptions.",
    tools: ["LLM", "Streamlit", "Pandas"],
    github: "https://github.com/yourname/demo2",
    demo: "https://yourdemo.com/demo2",
    members: [
      { name: "Veerendra Subhash", email: "veerendra@infoshare.com" },
      { name: "John Doe", email: "john.doe@infoshare.com" }
    ]
  }
];

function Projects() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter((project) =>
    `${project.title} ${project.description} ${project.tools.join(" ")} ${project.members.map(m => m.name).join(" ")}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
  <div className="main-content projects-container">
    <h2>Our Projects</h2>

    {/* Search Input */}
    <div style={{ textAlign: "center", marginBottom: "1rem" }}>
      <input
        type="text"
        placeholder="Search by title, tools, or member..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "0.5rem 1rem",
          width: "60%",
          maxWidth: "400px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "1rem"
        }}
      />
    </div>

    {/* Project Cards */}
    <div className="projects-grid">
      {filteredProjects.length > 0 ? (
        filteredProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))
      ) : (
        <p style={{ textAlign: "center" }}>No projects match your search.</p>
      )}
    </div>
  </div>
);

}

export default Projects;
