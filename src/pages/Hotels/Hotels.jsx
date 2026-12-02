import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaSearch,
  FaHotel,
  FaSlidersH,
  FaTimes,
  FaStar,
  FaMapMarkerAlt
} from "react-icons/fa";
import "./Hotels.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import HotelCard from "../../components/HotelCard/HotelCard";
import hotels from "../../data/hotels";

const Hotels = () => {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("destination") || ""
  );
  const [destination, setDestination] = useState("All");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20000);
  const [minRating, setMinRating] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("travelEaseHotelFavorites") || "[]");
  });
  const [showFilters, setShowFilters] = useState(false);

  const destinations = ["All", ...new Set(hotels.map((hotel) => hotel.destination))];
  const categories = ["All", ...new Set(hotels.map((hotel) => hotel.category))];

  const filteredHotels = useMemo(() => {
    let result = hotels.filter((hotel) => {
      const searchMatch =
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.destination.toLowerCase().includes(search.toLowerCase()) ||
        hotel.country.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase());

      const destinationMatch =
        destination === "All" || hotel.destination === destination;

      const categoryMatch =
        category === "All" || hotel.category === category;

      const priceMatch = hotel.price <= maxPrice;

      const ratingMatch =
        minRating === "All" || hotel.rating >= Number(minRating);

      return (
        searchMatch &&
        destinationMatch &&
        categoryMatch &&
        priceMatch &&
        ratingMatch
      );
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "reviews") {
      result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [search, destination, category, maxPrice, minRating, sortBy]);

  const toggleFavorite = (hotelId) => {
    const updatedFavorites = favorites.includes(hotelId)
      ? favorites.filter((id) => id !== hotelId)
      : [...favorites, hotelId];

    setFavorites(updatedFavorites);
    localStorage.setItem(
      "travelEaseHotelFavorites",
      JSON.stringify(updatedFavorites)
    );
  };

  const resetFilters = () => {
    setSearch("");
    setDestination("All");
    setCategory("All");
    setMaxPrice(20000);
    setMinRating("All");
    setSortBy("recommended");
  };

  return (
    <>
      <Navbar />

      <main className="hotels-page">
        <section className="hotels-hero">
          <div className="hotels-hero-content">
            <span>FIND YOUR PERFECT STAY</span>
            <h1>Discover Amazing Hotels</h1>
            <p>
              Find comfortable stays, beautiful resorts, and unforgettable
              places for your next trip.
            </p>

            <div className="hotel-search-box">
              <FaSearch />
              <input
                type="search"
                placeholder="Search hotels or destinations..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button onClick={() => setShowFilters(!showFilters)}>
                <FaSlidersH />
                Filters
              </button>
            </div>
          </div>
        </section>

        <section className="hotels-listing-section">
          <div className="hotels-listing-heading">
            <div>
              <span>ACCOMMODATIONS</span>
              <h2>Explore Hotels</h2>
              <p>
                {filteredHotels.length} hotels found for your next stay
              </p>
            </div>

            <div className="hotel-sort-control">
              <label htmlFor="hotel-sort">Sort by</label>
              <select
                id="hotel-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div className="mobile-filter-panel">
              <button
                className="close-mobile-filter"
                onClick={() => setShowFilters(false)}
              >
                <FaTimes />
              </button>
              <HotelFilters
                destinations={destinations}
                categories={categories}
                destination={destination}
                setDestination={setDestination}
                category={category}
                setCategory={setCategory}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                resetFilters={resetFilters}
              />
            </div>
          )}

          <div className="hotels-layout">
            <aside className="hotels-filter-sidebar">
              <HotelFilters
                destinations={destinations}
                categories={categories}
                destination={destination}
                setDestination={setDestination}
                category={category}
                setCategory={setCategory}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                resetFilters={resetFilters}
              />
            </aside>

            <div className="hotels-results">
              {filteredHotels.length > 0 ? (
                <div className="hotels-grid">
                  {filteredHotels.map((hotel) => (
                    <HotelCard
                      key={hotel.id}
                      hotel={hotel}
                      favorite={favorites.includes(hotel.id)}
                      onFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className="hotels-empty-state">
                  <FaHotel />
                  <h3>No hotels found</h3>
                  <p>Try changing your search or filter options.</p>
                  <button onClick={resetFilters}>Clear All Filters</button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

const HotelFilters = ({
  destinations,
  categories,
  destination,
  setDestination,
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  resetFilters
}) => {
  return (
    <div className="hotel-filters">
      <div className="hotel-filter-heading">
        <h3>Filters</h3>
        <button onClick={resetFilters}>Reset</button>
      </div>

      <div className="hotel-filter-group">
        <label htmlFor="hotel-destination">
          <FaMapMarkerAlt /> Destination
        </label>
        <select
          id="hotel-destination"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
        >
          {destinations.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="hotel-filter-group">
        <label htmlFor="hotel-category">Hotel Type</label>
        <select
          id="hotel-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="hotel-filter-group">
        <label htmlFor="hotel-price">Maximum Price / Night</label>
        <strong>₹{maxPrice.toLocaleString("en-IN")}</strong>
        <input
          id="hotel-price"
          type="range"
          min="3000"
          max="20000"
          step="500"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
        />
        <div className="hotel-price-range">
          <span>₹3,000</span>
          <span>₹20,000</span>
        </div>
      </div>

      <div className="hotel-filter-group">
        <label htmlFor="hotel-rating">
          <FaStar /> Minimum Rating
        </label>
        <select
          id="hotel-rating"
          value={minRating}
          onChange={(event) => setMinRating(event.target.value)}
        >
          <option value="All">All Ratings</option>
          <option value="4">4.0 and above</option>
          <option value="4.5">4.5 and above</option>
          <option value="4.8">4.8 and above</option>
        </select>
      </div>
    </div>
  );
};

export default Hotels;
