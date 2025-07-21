function Footer() {
  return (
    <footer style={{
      textAlign: "center",
      padding: "1rem",
      backgroundColor: "#eee",
      marginTop: "2rem",
      fontSize: "0.9rem"
    }}>
      © {new Date().getFullYear()} Medapati Veerendra Subhash Reddy. All rights reserved.
    </footer>
  );
}

export default Footer;
