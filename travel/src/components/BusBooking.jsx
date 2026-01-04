import { useState } from "react";
import { useNavigate } from "react-router-dom";
import busData from "../Data/busData";
import SearchForm from "./SearchForm";
import BookingCard from "./BookingCard";


function BusBooking() {
  const [filteredBuses, setFilteredBuses] = useState(busData);
  const navigate = useNavigate();

  const handleSearch = (source, destination, seatType, minPrice, maxPrice) => {
    const result = busData.filter((bus) => {
      return (
        bus.source.toLowerCase().includes(source.toLowerCase()) &&
        bus.destination.toLowerCase().includes(destination.toLowerCase()) &&
        (seatType === "" || bus.seatType === seatType) &&
        (minPrice === "" || bus.price >= Number(minPrice)) &&
        (maxPrice === "" || bus.price <= Number(maxPrice))
      );
    });
    setFilteredBuses(result);
  };

  const handleBook = (bus) => {
    navigate("/summary", { state: { bus } });
  };

  return (
    <div className="bus-booking-container">
      <h2 className="bus-booking-title"> Bus Booking</h2>
      <SearchForm onSearch={handleSearch} />
      <div className="bus-list">
        {filteredBuses.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>No buses found</p>
        ) : (
          filteredBuses.map((bus) => (
            <BookingCard key={bus.id} bus={bus} onBook={() => handleBook(bus)} />
          ))
        )}
      </div>
    </div>
  );
}

export default BusBooking;