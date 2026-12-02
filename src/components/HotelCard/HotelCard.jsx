import { Link } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaHeart,
  FaWifi,
  FaSwimmingPool,
  FaUtensils
} from "react-icons/fa";
import "./HotelCard.css";

const HotelCard = ({ hotel, favorite, onFavorite }) => {
  const amenityIcons = {
    "Free Wi-Fi": <FaWifi />,
    "Swimming Pool": <FaSwimmingPool />,
    "Pool": <FaSwimmingPool />,
    "Restaurant": <FaUtensils />
  };

  return (
    <article className="hotel-card">
      <div className="hotel-card-image">
        <img src={hotel.image} alt={hotel.name} />

        <span className="hotel-category">{hotel.category}</span>

        <button
          className={`hotel-favorite ${favorite ? "active" : ""}`}
          onClick={() => onFavorite(hotel.id)}
          aria-label="Toggle hotel favorite"
        >
          <FaHeart />
        </button>
      </div>

      <div className="hotel-card-content">
        <div className="hotel-card-location">
          <FaMapMarkerAlt />
          <span>{hotel.location}</span>
        </div>

        <h3>{hotel.name}</h3>

        <div className="hotel-card-rating">
          <FaStar />
          <strong>{hotel.rating}</strong>
          <span>({hotel.reviews.toLocaleString("en-IN")} reviews)</span>
        </div>

        <p className="hotel-card-description">{hotel.description}</p>

        <div className="hotel-amenities">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity}>
              {amenityIcons[amenity] || <FaStar />}
              {amenity}
            </span>
          ))}
        </div>

        <div className="hotel-card-footer">
          <div>
            <span className="hotel-price-label">Starting from</span>
            <strong>₹{hotel.price.toLocaleString("en-IN")}</strong>
            <small>/ night</small>
          </div>

          <Link to={`/hotel/${hotel.id}`} className="hotel-details-link">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default HotelCard;
