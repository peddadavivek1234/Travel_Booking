import { useState } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHotel,
  FaBed,
  FaEnvelope,
  FaPhone,
  FaCopy,
  FaPrint,
  FaHome,
  FaSuitcase
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./BookingConfirmation.css";

const BookingConfirmation = () => {
  const location = useLocation();
  const [copied, setCopied] = useState(false);

  const booking =
    location.state?.booking ||
    (() => {
      try {
        const bookings = JSON.parse(
          localStorage.getItem("travelEaseBookings") || "[]"
        );

        return bookings.length
          ? bookings[bookings.length - 1]
          : null;
      } catch {
        return null;
      }
    })();

  if (!booking) {
    return <Navigate to="/hotels" replace />;
  }

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const copyBookingId = async () => {
    try {
      await navigator.clipboard.writeText(String(booking.id));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Navbar />

      <main className="confirmation-page">
        <section className="confirmation-success">
          <div className="confirmation-success-icon">
            <FaCheckCircle />
          </div>

          <span className="confirmation-eyebrow">
            BOOKING SUCCESSFUL
          </span>

          <h1>Your Trip Is Confirmed!</h1>

          <p>
            Thank you for choosing TravelEase. Your booking details
            are available below.
          </p>

          <div className="confirmation-booking-id">
            <span>Booking Reference</span>
            <div>
              <strong>{booking.id}</strong>
              <button onClick={copyBookingId} aria-label="Copy booking ID">
                <FaCopy />
              </button>
            </div>
            {copied && <small>Booking ID copied!</small>}
          </div>

          <span className="confirmation-status">
            <FaCheckCircle />
            {booking.status || "Confirmed"}
          </span>
        </section>

        <section className="confirmation-content">
          <div className="confirmation-main">
            <div className="confirmation-card">
              <div className="confirmation-card-heading">
                <div>
                  <span>YOUR ACCOMMODATION</span>
                  <h2>Booking Details</h2>
                </div>
                <FaHotel />
              </div>

              <div className="confirmation-hotel">
                <div className="confirmation-hotel-icon">
                  <FaHotel />
                </div>

                <div>
                  <h3>{booking.hotelName || "Hotel Booking"}</h3>
                  <p>
                    <FaMapMarkerAlt />
                    {booking.hotelLocation || booking.destination || "Location unavailable"}
                  </p>
                </div>
              </div>

              <div className="confirmation-details-grid">
                <div className="confirmation-detail">
                  <FaCalendarAlt />
                  <div>
                    <span>Check-in</span>
                    <strong>{formatDate(booking.checkIn)}</strong>
                  </div>
                </div>

                <div className="confirmation-detail">
                  <FaCalendarAlt />
                  <div>
                    <span>Check-out</span>
                    <strong>{formatDate(booking.checkOut)}</strong>
                  </div>
                </div>

                <div className="confirmation-detail">
                  <FaBed />
                  <div>
                    <span>Room Type</span>
                    <strong>{booking.roomType || "Standard Room"}</strong>
                  </div>
                </div>

                <div className="confirmation-detail">
                  <FaUsers />
                  <div>
                    <span>Guests</span>
                    <strong>
                      {booking.guests || 1} Guests
                    </strong>
                  </div>
                </div>
              </div>

              <div className="confirmation-stay-summary">
                <span>Total Stay</span>
                <strong>
                  {booking.nights || 1} Nights
                </strong>
              </div>
            </div>

            <div className="confirmation-card">
              <div className="confirmation-card-heading">
                <div>
                  <span>TRAVELLER INFORMATION</span>
                  <h2>Guest Details</h2>
                </div>
                <FaUsers />
              </div>

              <div className="confirmation-guest-details">
                <div>
                  <FaUsers />
                  <span>{booking.guestName || "Guest"}</span>
                </div>

                <div>
                  <FaEnvelope />
                  <span>{booking.email || "Email not provided"}</span>
                </div>

                <div>
                  <FaPhone />
                  <span>{booking.phone || "Phone not provided"}</span>
                </div>
              </div>
            </div>
          </div>

          <aside className="confirmation-sidebar">
            <div className="confirmation-price-card">
              <h3>Payment Summary</h3>

              <div className="confirmation-price-row">
                <span>Room Charges</span>
                <strong>
                  {formatCurrency(booking.subtotal ?? booking.total)}
                </strong>
              </div>

              {booking.tax !== undefined && (
                <div className="confirmation-price-row">
                  <span>Taxes</span>
                  <strong>{formatCurrency(booking.tax)}</strong>
                </div>
              )}

              {booking.discount > 0 && (
                <div className="confirmation-price-row discount">
                  <span>Discount</span>
                  <strong>-{formatCurrency(booking.discount)}</strong>
                </div>
              )}

              <div className="confirmation-price-divider"></div>

              <div className="confirmation-total">
                <span>Total Amount</span>
                <strong>{formatCurrency(booking.total)}</strong>
              </div>

              <div className="confirmation-payment-status">
                <FaCheckCircle />
                <span>Booking saved successfully</span>
              </div>

              <p className="confirmation-payment-note">
                This is a demo booking confirmation. No actual payment
                is processed by this frontend application.
              </p>

              <button
                className="confirmation-print-button"
                onClick={handlePrint}
              >
                <FaPrint />
                Print Confirmation
              </button>
            </div>

            <div className="confirmation-help-card">
              <h3>Need Help?</h3>
              <p>
                Keep your booking reference handy when checking your
                reservation details.
              </p>
              <Link to="/my-bookings">
                <FaSuitcase />
                View My Bookings
              </Link>
            </div>
          </aside>
        </section>

        <section className="confirmation-next-actions">
          <div>
            <h2>Ready for Your Next Adventure?</h2>
            <p>Explore more destinations and plan your next holiday.</p>
          </div>

          <div className="confirmation-action-buttons">
            <Link to="/" className="confirmation-home-button">
              <FaHome />
              Go to Home
            </Link>

            <Link to="/hotels" className="confirmation-explore-button">
              Explore Hotels
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default BookingConfirmation;
