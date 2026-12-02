import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
  FaUmbrellaBeach,
  FaCalendarAlt,
  FaUsers,
  FaGlobe,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import destinations from "../../data/destinations";
import "./DestinationDetails.css";

const DestinationDetails = () => {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => String(item.id) === String(id)
  );

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!destination) return;

    const savedFavorites = JSON.parse(
      localStorage.getItem("travelEaseFavorites") || "[]"
    );

    setIsFavorite(
      savedFavorites.some(
        (item) => String(item) === String(destination.id)
      )
    );
  }, [destination]);

  const handleFavorite = () => {
    if (!destination) return;

    const savedFavorites = JSON.parse(
      localStorage.getItem("travelEaseFavorites") || "[]"
    );

    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = savedFavorites.filter(
        (item) => String(item) !== String(destination.id)
      );
    } else {
      updatedFavorites = [...savedFavorites, destination.id];
    }

    localStorage.setItem(
      "travelEaseFavorites",
      JSON.stringify(updatedFavorites)
    );

    setIsFavorite(!isFavorite);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price || 0);

  if (!destination) {
    return (
      <>
        <Navbar />
        <div className="destination-not-found">
          <div className="not-found-icon">
            <FaGlobe />
          </div>
          <h2>Destination Not Found</h2>
          <p>
            Sorry, we couldn't find the destination you are looking for.
          </p>
          <Link to="/destinations" className="back-destinations-btn">
            <FaArrowLeft />
            Explore Destinations
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const attractions = Array.isArray(destination.attractions)
    ? destination.attractions
    : [];

  return (
    <div className="destination-details-page">
      <Navbar />

      <section className="destination-details-hero">
        <img
          src={destination.image}
          alt={destination.name}
          className="destination-details-hero-image"
        />

        <div className="destination-details-overlay"></div>

        <div className="destination-details-hero-content">
          <Link to="/destinations" className="destination-back-link">
            <FaArrowLeft />
            Back to Destinations
          </Link>

          <span className="destination-category-badge">
            <FaUmbrellaBeach />
            {destination.category || "Popular Destination"}
          </span>

          <h1>{destination.name}</h1>

          <p className="destination-hero-location">
            <FaMapMarkerAlt />
            {destination.country}
          </p>

          <div className="destination-hero-rating">
            <FaStar />
            <strong>{destination.rating || "4.8"}</strong>
            <span>
              ({destination.reviews || "100+"} reviews)
            </span>
          </div>
        </div>

        <button
          type="button"
          className={`destination-favorite-btn ${
            isFavorite ? "active" : ""
          }`}
          onClick={handleFavorite}
          aria-label={
            isFavorite ? "Remove from favourites" : "Add to favourites"
          }
        >
          <FaHeart />
        </button>
      </section>

      <main className="destination-details-container">
        <div className="destination-details-main">
          <div className="destination-details-heading">
            <div>
              <span className="destination-section-label">
                EXPLORE DESTINATION
              </span>
              <h2>Discover {destination.name}</h2>
              <p>
                <FaMapMarkerAlt />
                {destination.country}
              </p>
            </div>

            <div className="destination-price-box">
              <span>Starting from</span>
              <h3>{formatPrice(destination.price)}</h3>
              <small>Per person</small>
            </div>
          </div>

          <section className="destination-about-section">
            <h3>About This Destination</h3>
            <p>
              {destination.description ||
                `Discover the beauty of ${destination.name}, ${destination.country}. Explore amazing places, experience local culture, enjoy memorable activities, and create unforgettable travel memories with TravelEase.`}
            </p>
          </section>

          <section className="destination-highlights-section">
            <h3>Destination Highlights</h3>

            <div className="destination-highlights-grid">
              <div className="destination-highlight-card">
                <div className="highlight-icon">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>{destination.country}</p>
                </div>
              </div>

              <div className="destination-highlight-card">
                <div className="highlight-icon">
                  <FaStar />
                </div>
                <div>
                  <h4>Guest Rating</h4>
                  <p>{destination.rating || "4.8"} / 5</p>
                </div>
              </div>

              <div className="destination-highlight-card">
                <div className="highlight-icon">
                  <FaGlobe />
                </div>
                <div>
                  <h4>Travel Category</h4>
                  <p>{destination.category || "Popular"}</p>
                </div>
              </div>

              <div className="destination-highlight-card">
                <div className="highlight-icon">
                  <FaUsers />
                </div>
                <div>
                  <h4>Traveler Reviews</h4>
                  <p>{destination.reviews || "100+"} Reviews</p>
                </div>
              </div>
            </div>
          </section>

          <section className="destination-attractions-section">
            <h3>Popular Attractions</h3>

            {attractions.length > 0 ? (
              <div className="destination-attractions-grid">
                {attractions.map((attraction, index) => (
                  <div
                    className="destination-attraction-item"
                    key={`${attraction}-${index}`}
                  >
                    <FaCheckCircle />
                    <span>{attraction}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                Explore the local attractions and discover exciting places
                during your visit.
              </p>
            )}
          </section>

          <section className="destination-travel-section">
            <div className="destination-travel-icon">
              <FaCalendarAlt />
            </div>
            <div>
              <h3>Plan Your Next Adventure</h3>
              <p>
                Find comfortable hotels and make your trip memorable with
                TravelEase.
              </p>
            </div>
          </section>
        </div>

        <aside className="destination-booking-sidebar">
          <div className="destination-booking-card">
            <span className="destination-booking-label">
              YOUR NEXT ADVENTURE
            </span>

            <h3>Ready to Explore?</h3>

            <p>
              Discover the best hotels and accommodation options for your
              trip to {destination.name}.
            </p>

            <div className="destination-booking-price">
              <span>Starting from</span>
              <strong>{formatPrice(destination.price)}</strong>
              <small>Per person</small>
            </div>

            <Link to="/hotels" className="destination-hotels-btn">
              Explore Hotels
              <FaArrowRight />
            </Link>

            <button
              type="button"
              className={`destination-save-btn ${
                isFavorite ? "saved" : ""
              }`}
              onClick={handleFavorite}
            >
              <FaHeart />
              {isFavorite ? "Saved to Favourites" : "Save to Favourites"}
            </button>

            <div className="destination-booking-benefits">
              <div>
                <FaCheckCircle />
                <span>Easy hotel booking</span>
              </div>
              <div>
                <FaCheckCircle />
                <span>Multiple accommodation options</span>
              </div>
              <div>
                <FaCheckCircle />
                <span>Simple booking experience</span>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <section className="destination-bottom-cta">
        <div>
          <h2>Your Journey Starts Here</h2>
          <p>
            Explore more amazing destinations and find your next holiday
            experience.
          </p>
        </div>

        <Link to="/destinations">
          Browse All Destinations
          <FaArrowRight />
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default DestinationDetails;
