import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hotelData from "../data/hotelData";
import SearchForm from "./SearchForm";
import BookingCard from "./BookingCard";


function HotelBooking() {
  const [filteredHotels, setFilteredHotels] = useState(hotelData);
  const navigate = useNavigate();

  const handleSearch = (location, roomType, minPrice, maxPrice) => {
    const result = hotelData.filter((hotel) => {
      return (
        hotel.location.toLowerCase().includes(location.toLowerCase()) &&
        (roomType === "" || hotel.roomType === roomType) &&
        (minPrice === "" || hotel.price >= Number(minPrice)) &&
        (maxPrice === "" || hotel.price <= Number(maxPrice))
      );
    });
    setFilteredHotels(result);
  };

  const handleBook = (hotel) => {
    navigate("/summary", { state: { hotel } });
  };

  return (
    <div className="bus-booking-container">
      <h2 className="bus-booking-title"> Hotel Booking</h2>
      <SearchForm onSearch={handleSearch} />
      <div className="bus-list">
        {filteredHotels.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>No hotels found</p>
        ) : (
          filteredHotels.map((hotel) => (
            <BookingCard 
              key={hotel.id} 
              bus={hotel}  // Pass as bus for reuse
              onBook={() => handleBook(hotel)} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default HotelBooking;