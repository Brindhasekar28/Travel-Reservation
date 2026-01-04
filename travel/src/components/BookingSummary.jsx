
import { useLocation, useNavigate } from "react-router-dom";

function BookingSummary() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const item = state?.bus || state?.hotel || state?.flight || state?.train;

  if (!item) {
    return <p>No booking details found</p>;
  }

  const handleConfirm = () => {
    navigate("/success");
  };

  return (
    <div className="summary-box">
      <div>
        <h1>Booking Summary</h1>
        <p><strong>Operator:</strong> {item.operator || item.name || item.airline}</p>
        <p><strong>Route:</strong> {item.source} → {item.destination}</p>
        <p><strong>Type:</strong> {item.seatType || item.roomType || item.classType}</p>
        <p><strong>Duration:</strong> {item.duration}</p>
        <p><strong>Price:</strong> ₹{item.price}</p>
        <button onClick={handleConfirm}>Confirm Booking</button>
      </div>
    </div>
  );
}

export default BookingSummary;