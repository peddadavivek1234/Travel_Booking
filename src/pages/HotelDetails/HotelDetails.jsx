import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaHeart,
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaCar,
  FaConciergeBell,
  FaCheckCircle,
  FaArrowLeft,
  FaCalendarAlt,
  FaUsers,
  FaShareAlt
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import hotels from "../../data/hotels";
import "./HotelDetails.css";

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotel = hotels.find((item) => item.id === Number(id));

  const [selectedRoom, setSelectedRoom] = useState("Deluxe Room");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(
      localStorage.getItem("travelEaseHotelFavorites") || "[]"
    );

    return favorites.includes(Number(id));
  });

  const today = new Date().toISOString().split("T")[0];

  const roomOptions = [
    {
      name: "Standard Room",
      description: "Comfortable room with essential amenities.",
      price: hotel ? hotel.price : 0,
      capacity: 2,
      features: ["Free Wi-Fi", "Air Conditioning", "Private Bathroom"]
    },
    {
      name: "Deluxe Room",
      description: "Spacious room with upgraded comfort and views.",
      price: hotel ? Math.round(hotel.price * 1.3) : 0,
      capacity: 3,
      features: ["Free Wi-Fi", "Breakfast", "City or Garden View"]
    },
    {
      name: "Premium Suite",
      description: "Premium suite with extra space and luxury facilities.",
      price: hotel ? Math.round(hotel.price * 1.8) : 0,
      capacity: 4,
      features: ["Free Wi-Fi", "Breakfast", "Living Area", "Room Service"]
    }
  ];

  if (!hotel) {
    return (
      <>
        <Navbar />
        <div className="hotel-not-found">
          <h2>Hotel Not Found</h2>
          <p>The hotel you're looking for is unavailable.</p>
          <Link to="/hotels">Explore Hotels</Link>
        </div>
        <Footer />
      </>
    );
  }

  const toggleFavorite = () => {
    const favorites = JSON.parse(
      localStorage.getItem("travelEaseHotelFavorites") || "[]"
    );

    const updatedFavorites = favorites.includes(hotel.id)
      ? favorites.filter((item) => item !== hotel.id)
      : [...favorites, hotel.id];

    localStorage.setItem(
      "travelEaseHotelFavorites",
      JSON.stringify(updatedFavorites)
    );

    setIsFavorite(updatedFavorites.includes(hotel.id));
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert("Please select your check-in and check-out dates.");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    navigate(
      `/booking?hotel=${hotel.id}&room=${encodeURIComponent(selectedRoom)}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`
    );
  };

  const selectedRoomDetails = roomOptions.find(
    (room) => room.name === selectedRoom
  );

  const amenityIcons = {
    "Free Wi-Fi": <FaWifi />,
    "Swimming Pool": <FaSwimmingPool />,
    "Pool": <FaSwimmingPool />,
    "Restaurant": <FaUtensils />,
    "Parking": <FaCar />,
    "Room Service": <FaConciergeBell />
  };

  return (
    <>
      <Navbar />

      <main className="hotel-details-page">
        <div className="hotel-details-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hotels">Hotels</Link>
          <span>/</span>
          <span>{hotel.name}</span>
        </div>

        <section className="hotel-details-heading">
          <div>
            <span className="hotel-details-category">{hotel.category}</span>
            <h1>{hotel.name}</h1>
            <p>
              <FaMapMarkerAlt />
              {hotel.location}, {hotel.country}
            </p>
            <div className="hotel-details-rating">
              <FaStar />
              <strong>{hotel.rating}</strong>
              <span>
                {hotel.reviews.toLocaleString("en-IN")} guest reviews
              </span>
            </div>
          </div>

          <div className="hotel-details-actions">
            <button
              className={isFavorite ? "active" : ""}
              onClick={toggleFavorite}
              aria-label="Toggle favorite hotel"
            >
              <FaHeart />
            </button>
            <button
              onClick={() =>
                navigator.clipboard?.writeText(window.location.href)
              }
              aria-label="Copy hotel link"
            >
              <FaShareAlt />
            </button>
          </div>
        </section>

        <section className="hotel-details-gallery">
          <div className="hotel-gallery-main">
            <img src={hotel.image} alt={hotel.name} />
          </div>

          <div className="hotel-gallery-side">
            <img src={hotel.image} alt={`${hotel.name} room`} />
            <div className="hotel-gallery-caption">
              <span>Experience your perfect stay</span>
            </div>
          </div>
        </section>

        <div className="hotel-details-layout">
          <div className="hotel-details-main">
            <section className="hotel-about-section">
              <span className="hotel-section-eyebrow">WELCOME TO</span>
              <h2>{hotel.name}</h2>
              <p>{hotel.description}</p>
              <p>
                Enjoy a comfortable stay in {hotel.destination}, {hotel.country}.
                Explore nearby attractions, relax in thoughtfully designed
                rooms, and make your trip memorable with a convenient hotel
                experience.
              </p>
            </section>

            <section className="hotel-amenities-section">
              <span className="hotel-section-eyebrow">HOTEL FACILITIES</span>
              <h2>Popular Amenities</h2>

              <div className="hotel-amenities-grid">
                {hotel.amenities.map((amenity) => (
                  <div className="hotel-amenity-item" key={amenity}>
                    {amenityIcons[amenity] || <FaCheckCircle />}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="hotel-rooms-section">
              <span className="hotel-section-eyebrow">CHOOSE YOUR STAY</span>
              <h2>Available Room Types</h2>
              <p className="hotel-rooms-intro">
                Select a room that suits your travel needs.
              </p>

              <div className="hotel-room-list">
                {roomOptions.map((room) => (
                  <div
                    className={`hotel-room-card ${
                      selectedRoom === room.name ? "selected" : ""
                    }`}
                    key={room.name}
                  >
                    <div className="hotel-room-image">
                      <img src={hotel.image} alt={room.name} />
                    </div>

                    <div className="hotel-room-info">
                      <h3>{room.name}</h3>
                      <p>{room.description}</p>

                      <div className="hotel-room-features">
                        {room.features.map((feature) => (
                          <span key={feature}>
                            <FaCheckCircle />
                            {feature}
                          </span>
                        ))}
                      </div>

                      <span className="hotel-room-capacity">
                        <FaUsers />
                        Up to {room.capacity} guests
                      </span>
                    </div>

                    <div className="hotel-room-price">
                      <strong>
                        ₹{room.price.toLocaleString("en-IN")}
                      </strong>
                      <span>/ night</span>

                      <button
                        className={
                          selectedRoom === room.name
                            ? "selected-room-button"
                            : ""
                        }
                        onClick={() => setSelectedRoom(room.name)}
                      >
                        {selectedRoom === room.name
                          ? "Selected"
                          : "Select Room"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="hotel-policy-section">
              <span className="hotel-section-eyebrow">GOOD TO KNOW</span>
              <h2>Hotel Policies</h2>

              <div className="hotel-policy-grid">
                <div>
                  <FaCalendarAlt />
                  <h4>Check-in</h4>
                  <p>From 2:00 PM</p>
                </div>

                <div>
                  <FaCalendarAlt />
                  <h4>Check-out</h4>
                  <p>Before 11:00 AM</p>
                </div>

                <div>
                  <FaUsers />
                  <h4>Guests</h4>
                  <p>As per selected room capacity</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="hotel-booking-sidebar">
            <div className="hotel-booking-card">
              <span className="hotel-booking-eyebrow">YOUR STAY</span>
              <h2>Reserve Your Room</h2>

              <div className="hotel-selected-room">
                <span>Selected Room</span>
                <strong>{selectedRoom}</strong>
              </div>

              <div className="hotel-selected-price">
                <span>Price per night</span>
                <strong>
                  ₹{selectedRoomDetails.price.toLocaleString("en-IN")}
                </strong>
              </div>

              <div className="hotel-date-field">
                <label htmlFor="hotel-checkin">Check-in Date</label>
                <input
                  id="hotel-checkin"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(event) => setCheckIn(event.target.value)}
                />
              </div>

              <div className="hotel-date-field">
                <label htmlFor="hotel-checkout">Check-out Date</label>
                <input
                  id="hotel-checkout"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(event) => setCheckOut(event.target.value)}
                />
              </div>

              <div className="hotel-date-field">
                <label htmlFor="hotel-guests">Guests</label>
                <select
                  id="hotel-guests"
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                >
                  {Array.from(
                    { length: selectedRoomDetails.capacity },
                    (_, index) => index + 1
                  ).map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <button
                className="hotel-booking-button"
                onClick={handleBooking}
              >
                Continue to Booking
              </button>

              <p className="hotel-booking-note">
                You can review your booking details before confirming.
              </p>

              <Link to="/hotels" className="hotel-back-link">
                <FaArrowLeft />
                Back to Hotels
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default HotelDetails;
