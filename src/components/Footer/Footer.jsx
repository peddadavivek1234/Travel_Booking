import { Link } from "react-router-dom";
import {
  FaPlane,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-about">
            <Link to="/" className="footer-logo">
              <span><FaPlane /></span>
              Travel<span>Ease</span>
            </Link>

            <p>
              Discover amazing destinations, explore new cultures
              and create unforgettable memories with TravelEase.
              Your journey starts with us.
            </p>

            <div className="footer-socials">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/my-bookings">My Bookings</Link>
            <Link to="/profile">My Profile</Link>
          </div>

          <div className="footer-column">
            <h3>Popular Destinations</h3>
            <Link to="/destination/1">Bali, Indonesia</Link>
            <Link to="/destination/2">Paris, France</Link>
            <Link to="/destination/3">Maldives</Link>
            <Link to="/destination/4">Swiss Alps</Link>
            <Link to="/destinations">Explore More</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <p><FaMapMarkerAlt /> India</p>
            <p><FaPhoneAlt /> +91 98765 43210</p>
            <p><FaEnvelope /> support@travelease.com</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TravelEase. All Rights Reserved.</p>

          <div>
            <Link to="/profile">Privacy Policy</Link>
            <Link to="/profile">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
