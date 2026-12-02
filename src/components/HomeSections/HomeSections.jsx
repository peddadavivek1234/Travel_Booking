import { Link } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaArrowRight,
  FaClock,
  FaHeart,
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaPlane
} from "react-icons/fa";
import { useState } from "react";
import "./HomeSections.css";

const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    price: 24999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700",
    description: "Tropical beaches and beautiful temples."
  },
  {
    id: 2,
    name: "Paris",
    country: "France",
    price: 45999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700",
    description: "Romantic streets and iconic architecture."
  },
  {
    id: 3,
    name: "Maldives",
    country: "Maldives",
    price: 55999,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=700",
    description: "Luxury island escapes and crystal waters."
  },
  {
    id: 4,
    name: "Swiss Alps",
    country: "Switzerland",
    price: 62999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700",
    description: "Snowy mountains and breathtaking scenery."
  }
];

const packages = [
  {
    id: 1,
    name: "Bali Adventure Escape",
    location: "Bali, Indonesia",
    duration: "5 Days / 4 Nights",
    price: 29999,
    oldPrice: 36999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Romantic Paris Getaway",
    location: "Paris, France",
    duration: "6 Days / 5 Nights",
    price: 54999,
    oldPrice: 64999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Maldives Luxury Retreat",
    location: "Maldives",
    duration: "4 Days / 3 Nights",
    price: 69999,
    oldPrice: 82999,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=700",
    tag: "Luxury"
  }
];

const hotels = [
  {
    id: 1,
    name: "The Ocean Pearl Resort",
    location: "Maldives",
    price: 12999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700",
    amenities: ["Free WiFi", "Pool", "Restaurant"]
  },
  {
    id: 2,
    name: "Mountain View Retreat",
    location: "Switzerland",
    price: 9999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700",
    amenities: ["Free WiFi", "Restaurant", "Mountain View"]
  },
  {
    id: 3,
    name: "Tropical Paradise Hotel",
    location: "Bali, Indonesia",
    price: 7999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700",
    amenities: ["Free WiFi", "Pool", "Restaurant"]
  }
];

const DestinationCard = ({ item, favorite, onFavorite }) => {
  return (
    <div className="destination-card">
      <div className="destination-image">
        <img src={item.image} alt={item.name} />
        <button
          className={`favorite-button ${favorite ? "favorited" : ""}`}
          onClick={() => onFavorite(item.id)}
          aria-label="Save destination"
        >
          <FaHeart />
        </button>
        <span className="destination-rating">
          <FaStar /> {item.rating}
        </span>
      </div>

      <div className="destination-info">
        <div className="destination-location">
          <FaMapMarkerAlt />
          {item.country}
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>

        <div className="destination-bottom">
          <div>
            <span>Starting from</span>
            <h4>₹{item.price.toLocaleString("en-IN")}</h4>
          </div>
          <Link to={`/destination/${item.id}`} className="card-arrow">
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

const PackageCard = ({ item }) => {
  return (
    <div className="package-card">
      <div className="package-image">
        <img src={item.image} alt={item.name} />
        <span className="package-tag">{item.tag}</span>
        <span className="package-rating">
          <FaStar /> {item.rating}
        </span>
      </div>

      <div className="package-info">
        <div className="package-location">
          <FaMapMarkerAlt />
          {item.location}
        </div>

        <h3>{item.name}</h3>

        <div className="package-duration">
          <FaClock />
          {item.duration}
        </div>

        <div className="package-bottom">
          <div>
            <del>₹{item.oldPrice.toLocaleString("en-IN")}</del>
            <h4>₹{item.price.toLocaleString("en-IN")}</h4>
            <span>per person</span>
          </div>

          <Link to={`/destination/${item.id}`} className="package-button">
            View Trip
          </Link>
        </div>
      </div>
    </div>
  );
};

const HotelCard = ({ item }) => {
  return (
    <div className="hotel-card">
      <div className="hotel-image">
        <img src={item.image} alt={item.name} />
        <span className="hotel-rating">
          <FaStar /> {item.rating}
        </span>
      </div>

      <div className="hotel-info">
        <div className="hotel-location">
          <FaMapMarkerAlt />
          {item.location}
        </div>

        <h3>{item.name}</h3>

        <div className="hotel-amenities">
          {item.amenities.includes("Free WiFi") && <span><FaWifi /> WiFi</span>}
          {item.amenities.includes("Pool") && <span><FaSwimmingPool /> Pool</span>}
          {item.amenities.includes("Restaurant") && <span><FaUtensils /> Restaurant</span>}
        </div>

        <div className="hotel-bottom">
          <div>
            <h4>₹{item.price.toLocaleString("en-IN")}</h4>
            <span>per night</span>
          </div>

          <Link to={`/hotel/${item.id}`} className="hotel-button">
            View Hotel
          </Link>
        </div>
      </div>
    </div>
  );
};

const HomeSections = () => {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("travelEaseFavorites")) || [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (id) => {
    setFavorites((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      localStorage.setItem("travelEaseFavorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <main className="home-sections">

      <section className="home-section destinations-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">EXPLORE THE WORLD</span>
            <h2>Popular Destinations</h2>
            <p>Discover the most loved places around the world.</p>
          </div>

          <Link to="/destinations" className="view-all-link">
            View All <FaArrowRight />
          </Link>
        </div>

        <div className="destination-grid">
          {destinations.map((item) => (
            <DestinationCard
              key={item.id}
              item={item}
              favorite={favorites.includes(item.id)}
              onFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>

      <section className="home-section packages-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">TRAVEL YOUR WAY</span>
            <h2>Recommended Packages</h2>
            <p>Handpicked travel experiences for unforgettable memories.</p>
          </div>

          <Link to="/destinations" className="view-all-link">
            View All <FaArrowRight />
          </Link>
        </div>

        <div className="package-grid">
          {packages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="home-section hotels-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">STAY IN COMFORT</span>
            <h2>Featured Hotels</h2>
            <p>Find your perfect stay at our handpicked hotels.</p>
          </div>

          <Link to="/hotels" className="view-all-link">
            View All <FaArrowRight />
          </Link>
        </div>

        <div className="hotel-grid">
          {hotels.map((item) => (
            <HotelCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="offer-section">
        <div className="offer-content">
          <span className="offer-label">LIMITED TIME OFFER</span>
          <h2>Make Your Next Trip More Special!</h2>
          <p>
            Get amazing discounts on your next adventure.
            Explore beautiful destinations and save more.
          </p>

          <div className="offer-code">
            <span>Use Promo Code</span>
            <strong>TRAVEL20</strong>
          </div>

          <Link to="/destinations" className="offer-button">
            Explore Offers <FaArrowRight />
          </Link>
        </div>

        <div className="offer-decoration">
          <FaPlane />
          <div className="offer-discount">
            <strong>20%</strong>
            <span>OFF</span>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="newsletter-content">
          <span className="section-subtitle">STAY INSPIRED</span>
          <h2>Get Travel Inspiration in Your Inbox</h2>
          <p>Subscribe to receive exclusive travel deals and destination ideas.</p>

          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing to TravelEase!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>

    </main>
  );
};

export default HomeSections;
