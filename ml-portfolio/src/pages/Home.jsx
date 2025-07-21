import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="main-content">
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.8rem", marginBottom: "1rem", fontWeight: "bold" }}>
        Infoshare AI/ML Project Portfolio
      </h1>

      <p
        style={{
          fontSize: "1.2rem",
          marginBottom: "2rem",
          maxWidth: "800px",
          marginInline: "auto",
          textAlign: "justify",
          lineHeight: "1.8"
        }}
      >
        Welcome to our Machine Learning showcase — a collaborative effort by a passionate team of six engineers from
        <strong> Infoshare Systems</strong>. Spanning across continents — with team members based in India and the United States —
        we’ve united our skills to tackle complex business challenges using AI and ML.
        <br /><br />
        From cybersecurity to HR analytics, our portfolio reflects our hard work, real-world experimentation, and
        innovation-driven mindset. This platform is not just a collection of projects — it’s a testament to what a
        well-synced global team can build when driven by purpose, mentorship, and creativity.
      </p>

      <Link
        to="/projects"
        style={{
          padding: "0.75rem 1.5rem",
          backgroundColor: "#007bff",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "1rem"
        }}
      >
        Explore Our Projects
      </Link>
    </div>
    </div>
  );
}

export default Home;
