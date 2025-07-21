import React, { useState } from "react";
import { FaUser, FaEnvelope } from "react-icons/fa";

export default function ProjectCard({ project }) {
  const [showMembers, setShowMembers] = useState(false);

  const toggleMembers = () => {
    setShowMembers(!showMembers);
  };

  return (
    <div
      style={{
        margin: "10px",
        padding: "1.5rem",
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      <div>
        <h3 style={{ marginBottom: "0.5rem" }}>{project.title}</h3>
        <p style={{ textAlign: "justify" }}>{project.description}</p>
        <p style={{ textAlign: "left" }}><strong>Tools:</strong> {project.tools.join(", ")}</p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1.5rem"
        }}
      >
        {/* Left: Person Icon */}
        <FaUser
          onClick={toggleMembers}
          style={{ cursor: "pointer", fontSize: "1.2rem" }}
          title="View Members"
        />

        {/* Right: Buttons */}
        <div style={{ display: "flex", gap: "0.8rem" }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.4rem 0.8rem",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "5px",
              textDecoration: "none",
              fontSize: "0.9rem"
            }}
          >
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.4rem 0.8rem",
              backgroundColor: "#007bff",
              color: "#fff",
              borderRadius: "5px",
              textDecoration: "none",
              fontSize: "0.9rem"
            }}
          >
            Live Demo
          </a>
        </div>
      </div>

      {/* Popup Members */}
      {showMembers && (
        <div
          style={{
            position: "absolute",
            bottom: "3.5rem",
            left: "0",
            width: "100%",
            background: "#f9f9f9",
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            zIndex: 10
          }}
        >
          <strong>Team Members:</strong>
          <ul style={{ listStyle: "none", padding: 0, marginTop: "0.5rem" }}>
            {project.members.map((member, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.5rem"
                }}
              >
                <span>{member.name}</span>
                <a
                  href={`mailto:${member.email}`}
                  title={member.email}
                  style={{
                    color: "#007bff",
                    textDecoration: "none",
                    marginLeft: "10px"
                  }}
                >
                  <FaEnvelope />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
