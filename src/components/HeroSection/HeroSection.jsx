import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaStar
} from "react-icons/fa";
import "./HeroSection.css";
import SearchBar from "../SearchBar/SearchBar";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <FaStar />
          Discover Your Next Adventure
        </div>

        <h1>
          Explore The World,
          <br />
          <span>One Journey</span> At A Time.
        </h1>

        <p>
          Discover breathtaking destinations, unforgettable experiences
          and amazing travel deals. Your next adventure starts here.
        </p>

        <div className="hero-buttons">
          <Link to="/destinations" className="hero-primary-button">
            Explore Destinations
            <FaArrowRight />
          </Link>

          <Link to="/hotels" className="hero-secondary-button">
            Discover Hotels
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h3>500+</h3>
            <span>Destinations</span>
          </div>
          <div>
            <h3>1K+</h3>
            <span>Happy Travelers</span>
          </div>
          <div>
            <h3>4.9/5</h3>
            <span>Customer Rating</span>
          </div>
        </div>

        <SearchBar />
      </div>
    </section>
  );
};

export default HeroSection;
