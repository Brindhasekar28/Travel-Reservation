import { useNavigate } from "react-router-dom";


function BookingSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-box">
      <div>
        <h1>🎉 Booking Confirmed!</h1>
        <p>Your ticket has been successfully booked.</p>
        <div>
          <p>✔ Seat Reserved</p>
          <p>✔ Payment Successful</p>
          <p>✔ Confirmation Sent</p>
        </div>
        <button onClick={() => navigate("/")}>Go to Home</button>
      </div>
    </div>
  );
}

export default BookingSuccess;