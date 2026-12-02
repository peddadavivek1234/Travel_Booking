import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaSearch,
  FaSlidersH,
  FaTimes,
  FaMapMarkedAlt,
  FaGlobe,
  FaWallet
} from "react-icons/fa";


import "./Destinations.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import DestinationCard from "../../components/DestinationCard/DestinationCard";
import destinations from "../../data/destinations";

const Destinations = () => {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [country, setCountry] = useState("All Countries");
  const [category, setCategory] = useState("All Categories");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState("recommended");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("travelEaseFavorites")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const countries = [
    "All Countries",
    ...new Set(destinations.map((item) => item.country))
  ];

  const categories = [
    "All Categories",
    ...new Set(destinations.map((item) => item.category))
  ];

  const toggleFavorite = (id) => {
    setFavorites((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      localStorage.setItem("travelEaseFavorites", JSON.stringify(updated));
      return updated;
    });
  };

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.country.toLowerCase().includes(search.toLowerCase()) ||
        item.attractions.some((attraction) =>
          attraction.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCountry =
        country === "All Countries" || item.country === country;

      const matchesCategory =
        category === "All Categories" || item.category === category;

      const matchesPrice =
        item.price >= minPrice && item.price <= maxPrice;

      return (
        matchesSearch &&
        matchesCountry &&
        matchesCategory &&
        matchesPrice
      );
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, country, category, minPrice, maxPrice, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCountry("All Countries");
    setCategory("All Categories");
    setMinPrice(0);
    setMaxPrice(100000);
    setSortBy("recommended");
  };

  const activeFilters =
    search ||
    country !== "All Countries" ||
    category !== "All Categories" ||
    minPrice !== 0 ||
    maxPrice !== 100000;

  return (
    <>
      <Navbar />

      <main className="destinations-page">

        <section className="destination-listing-hero">
          <div className="destination-listing-hero-overlay"></div>

          <div className="destination-listing-hero-content">
            <span>EXPLORE THE WORLD WITH TRAVELEASE</span>
            <h1>Find Your Perfect Destination</h1>
            <p>
              Discover incredible places, explore new cultures
              and plan your next unforgettable adventure.
            </p>

            <div className="destination-hero-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search destinations, countries or attractions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="destination-listing-container">

          <div className="destination-listing-heading">
            <div>
              <span className="section-subtitle">DISCOVER AMAZING PLACES</span>
              <h2>Explore Destinations</h2>
              <p>Find the perfect destination for your next adventure.</p>
            </div>

            <div className="destination-count">
              <FaGlobe />
              {filteredDestinations.length} Destinations Found
            </div>
          </div>

          <div className="destination-listing-layout">

            <aside className="destination-filters">

              <div className="filter-heading">
                <h3><FaSlidersH /> Filters</h3>
                <button onClick={clearFilters}>Reset All</button>
              </div>

              <div className="filter-group">
                <h4><FaGlobe /> Country</h4>

                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  {countries.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <h4><FaMapMarkedAlt /> Category</h4>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <h4><FaWallet /> Price Range</h4>

                <div className="price-inputs">
                  <label>
                    <span>Min Price</span>
                    <input
                      type="number"
                      min="0"
                      max={maxPrice}
                      value={minPrice}
                      onChange={(e) =>
                        setMinPrice(Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>

                  <label>
                    <span>Max Price</span>
                    <input
                      type="number"
                      min={minPrice}
                      value={maxPrice}
                      onChange={(e) =>
                        setMaxPrice(Math.max(minPrice, Number(e.target.value)))
                      }
                    />
                  </label>
                </div>

                <input
                  className="price-range-slider"
                  type="range"
                  min="10000"
                  max="100000"
                  step="1000"
                  value={Math.min(maxPrice, 100000)}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />

                <div className="price-range-labels">
                  <span>₹0</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <button className="clear-filter-button" onClick={clearFilters}>
                Clear All Filters
              </button>

            </aside>

            <div className="destination-results">

              <div className="destination-results-toolbar">
                <div>
                  <strong>{filteredDestinations.length} Places</strong>
                  <span> available for exploration</span>
                </div>

                <div className="destination-sort">
                  <label htmlFor="destination-sort">Sort By:</label>
                  <select
                    id="destination-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              {activeFilters && (
                <div className="active-filter-info">
                  <span>Filters applied</span>
                  <button onClick={clearFilters}>
                    Clear <FaTimes />
                  </button>
                </div>
              )}

              {filteredDestinations.length > 0 ? (
                <div className="destination-listing-grid">
                  {filteredDestinations.map((item) => (
                    <DestinationCard
                      key={item.id}
                      destination={item}
                      favorite={favorites.includes(item.id)}
                      onFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className="no-destinations">
                  <FaSearch />
                  <h3>No Destinations Found</h3>
                  <p>
                    We couldn't find destinations matching your search.
                    Try changing your filters.
                  </p>
                  <button onClick={clearFilters}>
                    Reset Filters
                  </button>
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

export default Destinations;
