import React from "react";

const teamMembers = [
  { name: "Subhash Medapati", role: "ML Developer Intern", location: "Hyderabad, India" },
  { name: "Mahidhar Yarra", role: "ML Developer Intern", location: "Hyderabad, India" },
  { name: "Madhavan Kadiyala", role: "ML Developer Intern", location: "Hyderabad, India" },
  { name: "Bharathi Chinnaboina", role: "ML Developer Intern", location: "Hyderabad, India" },
  { name: "Shashank Nallabothu", role: "ML Developer Intern", location: "Mission Viejo, USA" },
  { name: "Disha Joshi", role: "ML Developer Intern", location: "Mission Viejo, USA" }
];

function About() {
  return (
    <div className="main-content">
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>About Our Team</h1>
      <p style={{ fontSize: "1.1rem", marginBottom: "2rem", textAlign: "justify" }}>
        We are a dynamic Machine Learning team at <strong>Infoshare Systems</strong>, collaborating across India and the United States. 
        With diverse backgrounds and shared passion for AI innovation, we built impactful projects that demonstrate 
        our capabilities in applying ML to real-world challenges. This webpage serves as a consolidated portfolio to present 
        our efforts to the higher leadership.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", justifyContent: "center" }}>
        {teamMembers.map((member, index) => (
          <div key={index} style={{
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "10px",
            minWidth: "200px",
            textAlign: "center",
            backgroundColor: "#f9f9f9"
          }}>
            <h3 style={{ margin: "0.5rem 0" }}>{member.name}</h3>
            <p style={{ margin: 0 }}>{member.role}</p>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>{member.location}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default About;