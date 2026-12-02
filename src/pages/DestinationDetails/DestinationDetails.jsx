import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaPlane,
  FaArrowLeft,
  FaCheckCircle,
  FaHeart,
  FaShareAlt
} from "react-icons/fa";
import "./DestinationDetails.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import destinations from "../../data/destinations";

const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  const [isFavorite, setIsFavorite] = React.useState(() => {
    const favorites = JSON.parse(
      localStorage.getItem("travelEaseFavorites") || "[]"
    );
    return favorites.includes(Number(id));
  });

  const toggleFavorite = () => {
    const favorites = JSON.parse(
      localStorage.getItem("travelEaseFavorites") || "[]"
    );

    const updatedFavorites = favorites.includes(destination.id)
      ? favorites.filter((item) => item !== destination.id)
      : [...favorites, destination.id];

    localStorage.setItem(
      "travelEaseFavorites",
      JSON.stringify(updatedFavorites)
    );

    setIsFavorite(!isFavorite);
  };

  if (!destination) {
    return (
      <>
        <Navbar />
        <div className="destination-not-found">
          <h2>Destination Not Found</h2>
          <p>The destination you're looking for doesn't exist.</p>
          <Link to="/destinations">Explore Destinations</Link>
        </div>
        <Footer />
      </>
    );
  }

  const handleBooking = () => {
    navigate(`/booking?destination=${destination.id}`);
  };

  const attractions = destination.attractions || [];

  return (
    <>
      <Navbar />

      <main className="destination-details-page">
        <div className="details-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/destinations">Destinations</Link>
          <span>/</span>
          <span>{destination.name}</span>
        </div>

        <section className="details-heading">
          <div>
            <span className="details-category">{destination.category}</span>
            <h1>{destination.name}</h1>
            <p>
              <FaMapMarkerAlt />
              {destination.country}
            </p>
          </div>

          <div className="details-actions">
            <button
              className={isFavorite ? "favorite active" : "favorite"}
              onClick={toggleFavorite}
              aria-label="Toggle favorite"
            >
              <FaHeart />
            </button>
            <button
              className="share-button"
              onClick={() =>
                navigator.clipboard?.writeText(window.location.href)
              }
              aria-label="Copy destination link"
            >
              <FaShareAlt />
            </button>
          </div>
        </section>

        <section className="destination-gallery">
          <div className="gallery-main">
            <img src={destination.image} alt={destination.name} />
          </div>
          <div className="gallery-side">
            <img src={destination.image} alt={`${destination.name} view`} />
            <div className="gallery-overlay">
              <span>Explore {destination.name}</span>
            </div>
          </div>
        </section>

        <div className="details-content">
          <div className="details-main-content">
            <section className="details-overview">
              <div className="section-title">
                <span>Discover</span>
                <h2>About {destination.name}</h2>
              </div>
              <p>
                {destination.description}
              </p>
              <p>
                Discover the beauty of {destination.name}, explore its
                memorable attractions, experience local culture, and enjoy
                an unforgettable holiday. Plan your trip and make wonderful
                travel memories.
              </p>
            </section>

            <section className="details-highlights">
              <div className="section-title">
                <span>Top experiences</span>
                <h2>Popular Attractions</h2>
              </div>

              <div className="attractions-grid">
                {attractions.length > 0 ? (
                  attractions.map((attraction, index) => (
                    <div className="attraction-item" key={index}>
                      <FaCheckCircle />
                      <span>{attraction}</span>
                    </div>
                  ))
                ) : (
                  <p>Attraction information will be updated soon.</p>
                )}
              </div>
            </section>

            <section className="details-travel-info">
              <div className="section-title">
                <span>Plan your journey</span>
                <h2>Travel Information</h2>
              </div>

              <div className="travel-info-grid">
                <div className="travel-info-card">
                  <FaCalendarAlt />
                  <div>
                    <h4>Best Time to Visit</h4>
                    <p>October – March</p>
                  </div>
                </div>

                <div className="travel-info-card">
                  <FaClock />
                  <div>
                    <h4>Recommended Stay</h4>
                    <p>4 – 6 Days</p>
                  </div>
                </div>

                <div className="travel-info-card">
                  <FaPlane />
                  <div>
                    <h4>Travel Type</h4>
                    <p>Holiday / Vacation</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="booking-sidebar">
            <div className="booking-card">
              <span className="booking-label">Starting from</span>
              <h2>₹{destination.price.toLocaleString("en-IN")}</h2>
              <span className="per-person">per person</span>

              <div className="booking-rating">
                <FaStar />
                <strong>{destination.rating}</strong>
                <span>({destination.reviews} reviews)</span>
              </div>

              <div className="booking-divider"></div>

              <div className="booking-benefit">
                <FaCheckCircle />
                <span>Handpicked travel experiences</span>
              </div>
              <div className="booking-benefit">
                <FaCheckCircle />
                <span>Flexible travel planning</span>
              </div>
              <div className="booking-benefit">
                <FaCheckCircle />
                <span>Easy booking process</span>
              </div>

              <button className="book-now-button" onClick={handleBooking}>
                Book This Trip
              </button>

              <Link to="/destinations" className="back-destinations">
                <FaArrowLeft />
                Explore Other Destinations
              </Link>
            </div>
          </aside>
        </div>

        <section className="similar-destinations">
          <div className="section-title">
            <span>Keep exploring</span>
            <h2>Find Your Next Adventure</h2>
          </div>
          <Link to="/destinations" className="explore-more-button">
            Explore All Destinations
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default DestinationDetails;
