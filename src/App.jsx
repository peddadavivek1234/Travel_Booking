import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Destinations from "./pages/Destinations/Destinations";
import DestinationDetails from "./pages/DestinationDetails/DestinationDetails";
import Hotels from "./pages/Hotels/Hotels";
import HotelDetails from "./pages/HotelDetails/HotelDetails";
import Booking from "./pages/Booking/Booking";
import BookingConfirmation from "./pages/BookingConfirmation/BookingConfirmation";
import MyBookings from "./pages/MyBookings/MyBookings";
import Profile from "./pages/Profile/Profile";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destination/:id" element={<DestinationDetails />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
      <Route path="/booking" element={<Booking />} />
      <Route
        path="/booking-confirmation"
        element={<BookingConfirmation />}
      />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/profile" element={<Profile />} />
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
            404 - Page Not Found
          </div>
        }
      />
    </Routes>
  );
};

export default App;
