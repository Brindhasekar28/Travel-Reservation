import { useState } from "react";
import { useNavigate } from "react-router-dom";
import flightData from "../data/flightData";
import SearchForm from "./SearchForm";
import BookingCard from "./BookingCard";


function FlightBooking() {
  const [filteredFlights, setFilteredFlights] = useState(flightData);
  const navigate = useNavigate();

  const handleSearch = (source, destination, minPrice, maxPrice) => {
    const result = flightData.filter((flight) => {
      return (
        flight.source.toLowerCase().includes(source.toLowerCase()) &&
        flight.destination.toLowerCase().includes(destination.toLowerCase()) &&
        (minPrice === "" || flight.price >= Number(minPrice)) &&
        (maxPrice === "" || flight.price <= Number(maxPrice))
      );
    });
    setFilteredFlights(result);
  };

  const handleBook = (flight) => {
    navigate("/summary", { state: { flight } });
  };

  return (
    <div className="bus-booking-container">
      <h2 className="bus-booking-title"> Flight Booking</h2>
      <SearchForm onSearch={handleSearch} />
      <div className="bus-list">
        {filteredFlights.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>No flights found</p>
        ) : (
          filteredFlights.map((flight) => (
            <BookingCard 
              key={flight.id} 
              bus={flight}
              onBook={() => handleBook(flight)} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default FlightBooking;