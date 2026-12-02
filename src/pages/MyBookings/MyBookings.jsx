import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaHotel,
  FaMapMarkerAlt,
  FaSearch,
  FaTimesCircle,
  FaTrashAlt,
  FaUsers,
  FaWallet,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import hotels from "../../data/hotels";
import "./MyBookings.css";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("travelEaseBookings") || "[]"
    );
    setBookings(savedBookings);
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getBookingStatus = (booking) => {
    if (booking.status === "Cancelled") return "Cancelled";

    const checkOut = new Date(`${booking.checkOut}T00:00:00`);

    if (checkOut < today) return "Completed";

    return "Upcoming";
  };

  const filteredBookings = useMemo(() => {
    return bookings
      .filter((booking) => {
        const status = getBookingStatus(booking);

        if (activeFilter !== "All" && status !== activeFilter) {
          return false;
        }

        const search = searchTerm.toLowerCase().trim();

        return (
          !search ||
          booking.hotelName?.toLowerCase().includes(search) ||
          booking.id?.toLowerCase().includes(search) ||
          booking.guestName?.toLowerCase().includes(search) ||
          booking.hotelLocation?.toLowerCase().includes(search)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.bookingDate || 0) - new Date(a.bookingDate || 0)
      );
  }, [bookings, activeFilter, searchTerm]);

  const filterCounts = {
    All: bookings.length,
    Upcoming: bookings.filter(
      (booking) => getBookingStatus(booking) === "Upcoming"
    ).length,
    Completed: bookings.filter(
      (booking) => getBookingStatus(booking) === "Completed"
    ).length,
    Cancelled: bookings.filter(
      (booking) => getBookingStatus(booking) === "Cancelled"
    ).length,
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const updateBookings = (updatedBookings) => {
    setBookings(updatedBookings);
    localStorage.setItem(
      "travelEaseBookings",
      JSON.stringify(updatedBookings)
    );
  };

  const handleCancelBooking = (bookingId) => {
    const booking = bookings.find((item) => item.id === bookingId);

    if (!booking || getBookingStatus(booking) !== "Upcoming") return;

    const confirmed = window.confirm(
      `Are you sure you want to cancel booking ${bookingId}?`
    );

    if (!confirmed) return;

    const updatedBookings = bookings.map((item) =>
      item.id === bookingId
        ? { ...item, status: "Cancelled" }
        : item
    );

    updateBookings(updatedBookings);
    setSelectedBooking(null);
  };

  const getHotelImage = (booking) => {
    const hotel = hotels.find(
      (item) => item.id === Number(booking.hotelId)
    );

    return hotel?.image || "";
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  const filters = ["All", "Upcoming", "Completed", "Cancelled"];

  return (
    <>
      <Navbar />

      <main className="my-bookings-page">
        <div className="my-bookings-container">
          <section className="my-bookings-heading">
            <div>
              <span className="my-bookings-eyebrow">YOUR TRAVEL ACCOUNT</span>
              <h1>My Bookings</h1>
              <p>Manage your reservations and keep track of your trips.</p>
            </div>

            <Link to="/hotels" className="explore-hotels-button">
              <FaHotel /> Explore Hotels
            </Link>
          </section>

          <section className="booking-stats">
            <div className="booking-stat-card">
              <div className="booking-stat-icon total">
                <FaHotel />
              </div>
              <div>
                <span>Total Bookings</span>
                <strong>{bookings.length}</strong>
              </div>
            </div>

            <div className="booking-stat-card">
              <div className="booking-stat-icon upcoming">
                <FaClock />
              </div>
              <div>
                <span>Upcoming Trips</span>
                <strong>{filterCounts.Upcoming}</strong>
              </div>
            </div>

            <div className="booking-stat-card">
              <div className="booking-stat-icon completed">
                <FaCheckCircle />
              </div>
              <div>
                <span>Completed</span>
                <strong>{filterCounts.Completed}</strong>
              </div>
            </div>

            <div className="booking-stat-card">
              <div className="booking-stat-icon cancelled">
                <FaTimesCircle />
              </div>
              <div>
                <span>Cancelled</span>
                <strong>{filterCounts.Cancelled}</strong>
              </div>
            </div>
          </section>

          <section className="bookings-content">
            <div className="bookings-toolbar">
              <div className="booking-filter-tabs">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={activeFilter === filter ? "active" : ""}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                    <span>{filterCounts[filter]}</span>
                  </button>
                ))}
              </div>

              <div className="booking-search">
                <FaSearch />
                <input
                  type="search"
                  placeholder="Search hotel or booking ID..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
            </div>

            <div className="bookings-list">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => {
                  const status = getBookingStatus(booking);
                  const image = getHotelImage(booking);

                  return (
                    <article className="my-booking-card" key={booking.id}>
                      <div className="my-booking-image">
                        {image ? (
                          <img src={image} alt={booking.hotelName} />
                        ) : (
                          <div className="booking-image-placeholder">
                            <FaHotel />
                          </div>
                        )}
                      </div>

                      <div className="my-booking-main">
                        <div className="my-booking-top">
                          <div>
                            <span className="booking-reference">
                              BOOKING ID: {booking.id}
                            </span>
                            <h2>{booking.hotelName}</h2>
                            <p className="booking-location">
                              <FaMapMarkerAlt />
                              {booking.hotelLocation || "Location not available"}
                            </p>
                          </div>

                          <span className={`booking-status ${getStatusClass(status)}`}>
                            {status}
                          </span>
                        </div>

                        <div className="my-booking-details">
                          <div>
                            <FaCalendarAlt />
                            <span>
                              <small>Check-in</small>
                              <strong>{formatDate(booking.checkIn)}</strong>
                            </span>
                          </div>

                          <div>
                            <FaCalendarAlt />
                            <span>
                              <small>Check-out</small>
                              <strong>{formatDate(booking.checkOut)}</strong>
                            </span>
                          </div>

                          <div>
                            <FaUsers />
                            <span>
                              <small>Guests</small>
                              <strong>{booking.guests}</strong>
                            </span>
                          </div>

                          <div>
                            <FaWallet />
                            <span>
                              <small>Total Amount</small>
                              <strong>{formatCurrency(booking.total)}</strong>
                            </span>
                          </div>
                        </div>

                        <div className="my-booking-bottom">
                          <span>
                            {booking.roomType} · {booking.nights}{" "}
                            {booking.nights === 1 ? "Night" : "Nights"}
                          </span>

                          <div className="booking-actions">
                            <button
                              type="button"
                              className="view-booking-button"
                              onClick={() => setSelectedBooking(booking)}
                            >
                              View Details
                            </button>

                            {status === "Upcoming" && (
                              <button
                                type="button"
                                className="cancel-booking-button"
                                onClick={() => handleCancelBooking(booking.id)}
                              >
                                <FaTrashAlt /> Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="no-bookings">
                  <div className="no-bookings-icon">
                    <FaHotel />
                  </div>
                  <h2>
                    {bookings.length === 0
                      ? "No Bookings Yet"
                      : "No Matching Bookings"}
                  </h2>
                  <p>
                    {bookings.length === 0
                      ? "Your travel reservations will appear here after you complete a booking."
                      : "Try another search term or select a different booking filter."}
                  </p>
                  <Link to="/hotels">Explore Hotels</Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {selectedBooking && (
        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <section
            className="booking-details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="booking-modal-close"
              onClick={() => setSelectedBooking(null)}
              aria-label="Close booking details"
            >
              ×
            </button>

            <span className="my-bookings-eyebrow">RESERVATION DETAILS</span>
            <h2>{selectedBooking.hotelName}</h2>
            <p className="modal-booking-id">
              Booking ID: {selectedBooking.id}
            </p>

            <div className="modal-status-row">
              <span>Booking Status</span>
              <strong
                className={`booking-status ${getStatusClass(
                  getBookingStatus(selectedBooking)
                )}`}
              >
                {getBookingStatus(selectedBooking)}
              </strong>
            </div>

            <div className="modal-detail-grid">
              <div>
                <small>Guest Name</small>
                <strong>{selectedBooking.guestName}</strong>
              </div>
              <div>
                <small>Email</small>
                <strong>{selectedBooking.email}</strong>
              </div>
              <div>
                <small>Phone</small>
                <strong>{selectedBooking.phone}</strong>
              </div>
              <div>
                <small>Room Type</small>
                <strong>{selectedBooking.roomType}</strong>
              </div>
              <div>
                <small>Check-in</small>
                <strong>{formatDate(selectedBooking.checkIn)}</strong>
              </div>
              <div>
                <small>Check-out</small>
                <strong>{formatDate(selectedBooking.checkOut)}</strong>
              </div>
              <div>
                <small>Guests</small>
                <strong>{selectedBooking.guests}</strong>
              </div>
              <div>
                <small>Duration</small>
                <strong>{selectedBooking.nights} Nights</strong>
              </div>
              <div>
                <small>Payment Method</small>
                <strong>{selectedBooking.paymentMethod || "Not specified"}</strong>
              </div>
              <div>
                <small>Booking Date</small>
                <strong>{formatDate(selectedBooking.bookingDate)}</strong>
              </div>
            </div>

            <div className="modal-total">
              <span>Total Amount</span>
              <strong>{formatCurrency(selectedBooking.total)}</strong>
            </div>

            {getBookingStatus(selectedBooking) === "Upcoming" && (
              <button
                type="button"
                className="modal-cancel-button"
                onClick={() => handleCancelBooking(selectedBooking.id)}
              >
                Cancel This Booking
              </button>
            )}
          </section>
        </div>
      )}

      <Footer />
    </>
  );
};

export default MyBookings;
