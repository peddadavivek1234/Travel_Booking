import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaSearch
} from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = () => {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests");

  const today = new Date().toISOString().split("T")[0];

  const handleSearch = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      alert("Please enter a destination");
      return;
    }

    const params = new URLSearchParams({
      search: destination,
      checkIn,
      checkOut,
      guests
    });

    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-field">
        <label>
          <FaMapMarkerAlt />
          Destination
        </label>
        <input
          type="text"
          placeholder="Where do you want to go?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <label>
          <FaCalendarAlt />
          Check In
        </label>
        <input
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (checkOut && e.target.value >= checkOut) {
              setCheckOut("");
            }
          }}
        />
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <label>
          <FaCalendarAlt />
          Check Out
        </label>
        <input
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <label>
          <FaUsers />
          Guests
        </label>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          <option>1 Guest</option>
          <option>2 Guests</option>
          <option>3 Guests</option>
          <option>4 Guests</option>
          <option>5+ Guests</option>
        </select>
      </div>

      <button type="submit" className="search-button">
        <FaSearch />
        <span>Search</span>
      </button>
    </form>
  );
};

export default SearchBar;
