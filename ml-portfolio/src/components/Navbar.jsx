import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    marginLeft: "1rem",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    textDecoration: "none",
    color: "black"
  };

  const activeStyle = {
    border: "2px solid #007bff",
    fontWeight: "bold",
    color: "#007bff"
  };

  return (
    <nav style={{
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "#eee",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  }}>
      {/* Left: Company/Brand Name */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
  <img
    src="../src/assets/infosharesystems_logo.jpeg"
    alt="Infoshare Logo"
    style={{ height: "40px", width: "40px", objectFit: "contain" }}
  />
  <h1 style={{ fontWeight: "bold", fontSize: "1.5rem", margin: 0 }}>
    <span style={{ color: "#0b3d91" }}>INFOSHARE</span>{" "}
    <span style={{ color: "#e15e07ff" }}>SYSTEMS</span>
  </h1>
</div>
      {/* Right: Navigation Links */}
      <div style={{ display: "flex", gap: "0.2rem", flexWrap: "wrap", justifyContent: "flex-end", marginRight: "2rem" }}>
        <NavLink
          to="/"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/projects"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
