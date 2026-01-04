import { useState } from "react";
import { useNavigate } from "react-router-dom";
import trainData from "../data/trainData";
import SearchForm from "./SearchForm";
import BookingCard from "./BookingCard";


function TrainBooking() {
  const [filteredTrains, setFilteredTrains] = useState(trainData);
  const navigate = useNavigate();

  const handleSearch = (source, destination, classType, minPrice, maxPrice) => {
    const result = trainData.filter((train) => {
      return (
        train.source.toLowerCase().includes(source.toLowerCase()) &&
        train.destination.toLowerCase().includes(destination.toLowerCase()) &&
        (classType === "" || train.classType === classType) &&
        (minPrice === "" || train.price >= Number(minPrice)) &&
        (maxPrice === "" || train.price <= Number(maxPrice))
      );
      
    });
    setFilteredTrains(result);
  };

  const handleBook = (train) => {
    navigate("/summary", { state: { train } });
  };

  return (
    <div className="bus-booking-container">
      <h2 className="bus-booking-title"> Train Booking</h2>
      <SearchForm onSearch={handleSearch} />
      <div className="bus-list">
        {filteredTrains.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>No trains found</p>
        ) : (
          filteredTrains.map((train) => (
            <BookingCard 
              key={train.id} 
              bus={train}
              onBook={() => handleBook(train)} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TrainBooking;