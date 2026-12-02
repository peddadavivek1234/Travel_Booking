import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt, FaHeart, FaArrowRight } from "react-icons/fa";
import "./DestinationCard.css";

const DestinationCard = ({ destination, favorite, onFavorite }) => {
  return (
    <div className="listing-destination-card">
      <div className="listing-destination-image">
        <img src={destination.image} alt={destination.name} />

        <button
          className={`listing-favorite ${favorite ? "active" : ""}`}
          onClick={() => onFavorite(destination.id)}
          aria-label="Toggle favorite"
        >
          <FaHeart />
        </button>

        <span className="listing-category">
          {destination.category}
        </span>
      </div>

      <div className="listing-destination-content">
        <div className="listing-location">
          <span>
            <FaMapMarkerAlt />
            {destination.country}
          </span>

          <span className="listing-rating">
            <FaStar /> {destination.rating}
          </span>
        </div>

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <div className="listing-attractions">
          <strong>Popular Attractions</strong>
          <div>
            {destination.attractions.slice(0, 3).map((attraction) => (
              <span key={attraction}>{attraction}</span>
            ))}
          </div>
        </div>

        <div className="listing-card-bottom">
          <div>
            <span>Starting from</span>
            <h4>₹{destination.price.toLocaleString("en-IN")}</h4>
            <small>{destination.reviews.toLocaleString("en-IN")} reviews</small>
          </div>

          <Link
            to={`/destination/${destination.id}`}
            className="listing-view-button"
          >
            View Details <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
