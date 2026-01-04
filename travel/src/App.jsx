import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import BusBooking from "./components/BusBooking";
import HotelBooking from "./components/HotelBooking";
import FlightBooking from "./components/FlightBooking";
import TrainBooking from "./components/TrainBooking";
import BookingSummary from "./components/BookingSummary";
import BookingSuccess from "./components/BookingSuccess";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bus" element={<BusBooking />} />
        <Route path="/hotel" element={<HotelBooking />} />
        <Route path="/flight" element={<FlightBooking />} />
        <Route path="/train" element={<TrainBooking />} />
        <Route path="/summary" element={<BookingSummary />} />
        <Route path="/success" element={<BookingSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;