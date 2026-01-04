import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px 20px", textAlign: "center", background: "linear-gradient(135deg, #f2f6f7ff 0%, hsla(204, 17%, 94%, 1.00) 100%)" , color: "Black", minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>Welcome to TravelHub</h1>
      <b style={{ fontSize: "1.2rem", marginBottom: "40px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
        Book Bus, Train, Flight & Hotel from one platform. Best prices guaranteed!
      </b>
      
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => navigate("/bus")} style={btnStyle("🚌" ,"rgba(237, 5, 5, 1)")}>Book Bus</button>
        <button onClick={() => navigate("/hotel")} style={btnStyle("🏨", "rgba(9, 248, 232, 1)")}>Book Hotel</button>
        <button onClick={() => navigate("/flight")} style={btnStyle("✈️", "#1b0ddcff")}>Book Flight</button>
        <button onClick={() => navigate("/train")} style={btnStyle("🚂", "rgba(236, 100, 16, 1)")}>Book Train</button>
      </div>
    </div>
  );
}

const btnStyle = (emoji, bgColor) => ({
  padding: "15px 30px",
  fontSize: "18px",
  border: "none",
  borderRadius: "50px",
  background: bgColor,
  color: "white",
  cursor: "pointer",
  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
  transition: "all 0.3s ease"
});

export default Home;