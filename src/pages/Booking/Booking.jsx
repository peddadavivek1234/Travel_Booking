import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaCheckCircle,
  FaCreditCard,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaUser,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import hotels from "../../data/hotels";
import "./Booking.css";

const Booking = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const hotelId = Number(searchParams.get("hotel"));
  const hotel = hotels.find((item) => item.id === hotelId);

  const roomType = searchParams.get("room") || "Deluxe Room";
  const initialCheckIn = searchParams.get("checkIn") || "";
  const initialCheckOut = searchParams.get("checkOut") || "";
  const initialGuests = Number(searchParams.get("guests")) || 2;

  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const difference = end.getTime() - start.getTime();

    return difference > 0
      ? Math.ceil(difference / (1000 * 60 * 60 * 24))
      : 0;
  }, [checkIn, checkOut]);

  const roomPrice = useMemo(() => {
    if (!hotel) return 0;

    const multipliers = {
      "Standard Room": 1,
      "Deluxe Room": 1.3,
      "Premium Suite": 1.8,
    };

    return Math.round(
      hotel.price * (multipliers[roomType] || 1)
    );
  }, [hotel, roomType]);

  const subtotal = roomPrice * nights;
  const tax = Math.round(subtotal * 0.12);
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal + tax - discount;

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "TRAVEL20") {
      setPromoApplied(true);
      setPromoMessage("Promo code applied! You saved 20%.");
      setError("");
    } else {
      setPromoApplied(false);
      setPromoMessage("Invalid promo code. Try TRAVEL20.");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!hotel) {
      setError("Hotel details could not be found.");
      return;
    }

    if (!guestName.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete all guest details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!checkIn || !checkOut || nights <= 0) {
      setError("Please select valid check-in and check-out dates.");
      return;
    }

    if (checkIn < today) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (guests < 1 || guests > 10) {
      setError("Please select between 1 and 10 guests.");
      return;
    }

    if (total <= 0) {
      setError("Please check your booking details.");
      return;
    }

    const existingBookings = JSON.parse(
      localStorage.getItem("travelEaseBookings") || "[]"
    );

    const newBooking = {
      id: `TE${Date.now()}`,
      hotelId: hotel.id,
      guestName: guestName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      hotelName: hotel.name,
      hotelLocation: hotel.location,
      roomType,
      checkIn,
      checkOut,
      guests,
      nights,
      subtotal,
      tax,
      discount,
      total,
      paymentMethod,
      status: "Confirmed",
      bookingDate: new Date().toISOString().split("T")[0],
    };

    localStorage.setItem(
      "travelEaseBookings",
      JSON.stringify([...existingBookings, newBooking])
    );

    navigate("/booking-confirmation", {
      state: { booking: newBooking },
    });
  };

  if (!hotel) {
    return (
      <>
        <Navbar />
        <div className="booking-not-found">
          <h2>Hotel Not Found</h2>
          <p>Please select a hotel before continuing with your booking.</p>
          <Link to="/hotels">Explore Hotels</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="booking-page">
        <div className="booking-container">
          <Link to={`/hotel/${hotel.id}`} className="booking-back-link">
            <FaArrowLeft /> Back to Hotel
          </Link>

          <div className="booking-heading">
            <span>COMPLETE YOUR RESERVATION</span>
            <h1>Confirm Your Booking</h1>
            <p>Enter your details and review your trip before confirming.</p>
          </div>

          <form onSubmit={handleSubmit} className="booking-layout">
            <div className="booking-form-column">
              <section className="booking-card">
                <div className="booking-section-heading">
                  <span className="booking-icon">
                    <FaUser />
                  </span>
                  <div>
                    <h2>Guest Information</h2>
                    <p>Enter the primary guest details.</p>
                  </div>
                </div>

                <div className="booking-fields">
                  <div className="booking-field full-field">
                    <label htmlFor="guestName">Full Name</label>
                    <input
                      id="guestName"
                      type="text"
                      value={guestName}
                      onChange={(event) => setGuestName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="booking-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="example@email.com"
                      required
                    />
                  </div>

                  <div className="booking-field">
                    <label htmlFor="phone">Mobile Number</label>
                    <input
                      id="phone"
                      type="tel"
                      maxLength="10"
                      value={phone}
                      onChange={(event) =>
                        setPhone(event.target.value.replace(/\D/g, ""))
                      }
                      placeholder="10-digit mobile number"
                      required
                    />
                  </div>
                </div>
              </section>

              <section className="booking-card">
                <div className="booking-section-heading">
                  <span className="booking-icon">
                    <FaCalendarAlt />
                  </span>
                  <div>
                    <h2>Travel Details</h2>
                    <p>Choose your stay dates and number of guests.</p>
                  </div>
                </div>

                <div className="booking-fields">
                  <div className="booking-field">
                    <label htmlFor="checkIn">Check-in Date</label>
                    <input
                      id="checkIn"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(event) => {
                        setCheckIn(event.target.value);
                        if (checkOut && event.target.value >= checkOut) {
                          setCheckOut("");
                        }
                      }}
                      required
                    />
                  </div>

                  <div className="booking-field">
                    <label htmlFor="checkOut">Check-out Date</label>
                    <input
                      id="checkOut"
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(event) => setCheckOut(event.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-field">
                    <label htmlFor="guests">Number of Guests</label>
                    <select
                      id="guests"
                      value={guests}
                      onChange={(event) => setGuests(Number(event.target.value))}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="booking-field">
                    <label>Duration</label>
                    <div className="booking-duration">
                      {nights} {nights === 1 ? "Night" : "Nights"}
                    </div>
                  </div>
                </div>
              </section>

              <section className="booking-card">
                <div className="booking-section-heading">
                  <span className="booking-icon">
                    <FaCreditCard />
                  </span>
                  <div>
                    <h2>Payment Method</h2>
                    <p>Select a demo payment method.</p>
                  </div>
                </div>

                <div className="payment-options">
                  <label className={paymentMethod === "card" ? "payment-option selected" : "payment-option"}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <FaCreditCard />
                    <span>Credit / Debit Card</span>
                  </label>

                  <label className={paymentMethod === "upi" ? "payment-option selected" : "payment-option"}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === "upi"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <FaShieldAlt />
                    <span>UPI Payment</span>
                  </label>

                  <label className={paymentMethod === "pay-later" ? "payment-option selected" : "payment-option"}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="pay-later"
                      checked={paymentMethod === "pay-later"}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <FaCheckCircle />
                    <span>Pay at Hotel</span>
                  </label>
                </div>

                <p className="booking-demo-note">
                  This is a frontend demo. No real payment will be processed.
                </p>
              </section>

              {error && <div className="booking-error">{error}</div>}

              <button
                type="submit"
                className="confirm-booking-button"
                disabled={nights <= 0}
              >
                Confirm Booking · {formatCurrency(total)}
              </button>

              <p className="booking-secure-note">
                <FaShieldAlt /> Your booking details are stored locally in this browser.
              </p>
            </div>

            <aside className="booking-summary-column">
              <section className="booking-card booking-summary-card">
                <h2>Your Trip Summary</h2>

                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="booking-hotel-image"
                />

                <div className="booking-hotel-info">
                  <h3>{hotel.name}</h3>
                  <p>
                    <FaMapMarkerAlt /> {hotel.location}, {hotel.country}
                  </p>
                  <span>{hotel.category}</span>
                </div>

                <div className="booking-summary-detail">
                  <span>Room Type</span>
                  <strong>{roomType}</strong>
                </div>

                <div className="booking-summary-detail">
                  <span>Check-in</span>
                  <strong>{checkIn || "Not selected"}</strong>
                </div>

                <div className="booking-summary-detail">
                  <span>Check-out</span>
                  <strong>{checkOut || "Not selected"}</strong>
                </div>

                <div className="booking-summary-detail">
                  <span>Guests</span>
                  <strong>{guests}</strong>
                </div>

                <div className="booking-summary-detail">
                  <span>Duration</span>
                  <strong>{nights} Nights</strong>
                </div>

                <div className="booking-promo">
                  <label htmlFor="promoCode">Promo Code</label>
                  <div className="promo-input-group">
                    <input
                      id="promoCode"
                      type="text"
                      value={promoCode}
                      onChange={(event) => {
                        setPromoCode(event.target.value);
                        setPromoApplied(false);
                        setPromoMessage("");
                      }}
                      placeholder="Enter code"
                    />
                    <button type="button" onClick={applyPromo}>
                      Apply
                    </button>
                  </div>
                  {promoMessage && (
                    <p className={promoApplied ? "promo-success" : "promo-error"}>
                      {promoMessage}
                    </p>
                  )}
                </div>

                <div className="booking-price-breakdown">
                  <div>
                    <span>Room Price × {nights} nights</span>
                    <strong>{formatCurrency(subtotal)}</strong>
                  </div>
                  <div>
                    <span>Taxes and Fees (12%)</span>
                    <strong>{formatCurrency(tax)}</strong>
                  </div>
                  {discount > 0 && (
                    <div className="booking-discount">
                      <span>Promo Discount</span>
                      <strong>-{formatCurrency(discount)}</strong>
                    </div>
                  )}
                </div>

                <div className="booking-total">
                  <span>Total Amount</span>
                  <strong>{formatCurrency(total)}</strong>
                </div>
              </section>
            </aside>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Booking;
