

function BookingCard({ bus, onBook }) {
  return (
    <div className="booking-card">
      <div className="booking-info">
        <h3>{bus.operator}</h3>
        <p><strong>{bus.source} → {bus.destination}</strong></p>
        <p>Seat: {bus.seatType}</p>
        <p>Duration: {bus.duration}</p>
        <p>Available: {bus.availableSeats} seats</p>
      </div>
      <div>
        <p className="price">₹{bus.price}</p>
        <button onClick={onBook}>Book Now</button>
      </div>
    </div>
  );
}

export default BookingCard;