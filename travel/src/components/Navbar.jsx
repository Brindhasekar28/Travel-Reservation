import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ 
      padding: "1rem", 
      background: "linear-gradient(90deg, #1a237e, #3f51b5)", 
      color: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center" }}>
        <h2 style={{ margin: 0, marginRight: "3rem" }}>✈️ TravelHub</h2>
        <Link to="/" style={{ color: "white", marginRight: "100px", textDecoration: "none", fontSize: "18px" }}>Home</Link>
        <Link to="/bus" style={{ color: "white", marginRight: "100px", textDecoration: "none", fontSize: "18px" }}> Bus</Link>
        <Link to="/hotel" style={{ color: "white", marginRight: "100px", textDecoration: "none", fontSize: "18px" }}> Hotel</Link>
        <Link to="/flight" style={{ color: "white", marginRight: "100px", textDecoration: "none", fontSize: "18px" }}> Flight</Link>
        <Link to="/train" style={{ color: "white", textDecoration: "none", fontSize: "18px" }}> Train</Link>
      </div>
    </nav>
  );
}

export default Navbar;