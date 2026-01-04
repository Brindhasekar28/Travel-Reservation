import { useState } from "react";

function SearchForm({ onSearch, type = "bus" }) {  // Added type prop
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [seatType, setSeatType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(source, destination, seatType, minPrice, maxPrice);
  };

  return (
    <form className="search-form" onSubmit={handleSearch}>
      <select value={source} onChange={(e) => setSource(e.target.value)}>
         <option value="">Source</option>
         <option value="Chennai">Chennai</option>
         <option value="Bangalore">Bangalore</option>
         <option value="Coimbatore">Coimbatore</option>
         <option value="Madurai">Madurai</option>
         <option value="Trichy">Trichy</option>
         <option value="Salem">Salem</option>
         <option value="Hyderabad">Hyderabad</option>
         <option value="Kochi">Kochi</option>
         <option value="Trivandrum">Trivandrum</option>
      </select>

      <select value={destination} onChange={(e) => setDestination(e.target.value)}>
         <option value="">Destination</option>
         <option value="Chennai">Chennai</option>
         <option value="Bangalore">Bangalore</option>
         <option value="Coimbatore">Coimbatore</option>
         <option value="Madurai">Madurai</option>
         <option value="Trichy">Trichy</option>
         <option value="Salem">Salem</option>
         <option value="Hyderabad">Hyderabad</option>
         <option value="Kochi">Kochi</option>
         <option value="Trivandrum">Trivandrum</option>
      </select>

      <select value={seatType} onChange={(e) => setSeatType(e.target.value)}>
        <option value="">All Types</option>
        <option value="AC Sleeper">AC Sleeper</option>
        <option value="Non-AC Sleeper">Non-AC Sleeper</option>
        <option value="AC Semi-Sleeper">AC Semi-Sleeper</option>
        <option value="Normal">Normal</option>
      </select>
      <input type="number" placeholder="Min Price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
      <input type="number" placeholder="Max Price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchForm;