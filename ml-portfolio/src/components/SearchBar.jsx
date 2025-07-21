// src/components/SearchBar.jsx
import React from "react";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div style={{ marginBottom: "1rem", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search projects..."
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
  );
}
