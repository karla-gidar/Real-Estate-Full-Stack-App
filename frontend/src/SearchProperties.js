import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import './App.css';

function SearchProperties() {
  const location = useLocation();
  const initialState = location.state || { searchType: "", city: "" };

  const [filters, setFilters] = useState({
    tip_proprietate: initialState.searchType === 'buy' ? 1 : initialState.searchType === 'rent' ? 2 : "",
    locatie: initialState.city,
    price: "",
    nr_camere: "",
  });

  const [announcements, setAnnouncements] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
  };

  const handleSearch = async () => {
    try {
      const response = await axios.post("http://localhost:8081/search-properties", filters);
      setAnnouncements(response.data);
    } catch (err) {
      console.error("Error fetching announcements:", err);
    }
  };

  useEffect(() => {
    handleSearch(); 
  }, [filters]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 4 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === 4 ? 0 : prev + 1));
  };

  return (
    <div>
      <nav className="navbar">
        <div className="container">
          <div className="logo-container">
            <img src="/log.png" alt="Elite Residences Logo" className="logo-img" />
            <h1 className="logo">Elite Residences</h1>
          </div>
          <ul className="nav-links">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/">Logout</Link></li>
          </ul>
        </div>
      </nav>

      <div className="search-properties-container">
        <h1>Search Announcements</h1>
        <div className="filters">
          <select
            name="tip_proprietate"
            value={filters.tip_proprietate}
            onChange={handleInputChange}
          >
            <option value="">Property Type</option>
            <option value="1">Buy</option>
            <option value="2">Rent</option>
          </select>

          <input
            type="text"
            name="locatie"
            placeholder="Location (City)"
            value={filters.locatie}
            onChange={handleInputChange}
          />

          <input
            type="number"
            name="price"
            placeholder="Max Price"
            value={filters.price}
            onChange={handleInputChange}
          />

          <input
            type="number"
            name="nr_camere"
            placeholder="Number of Rooms"
            value={filters.nr_camere}
            onChange={handleInputChange}
          />
        </div>

        <div className="results">
          {announcements.length > 0 ? (
            announcements.map((announcement, index) => (
              <div key={index} className="announcement-card">
                <div className="announcement-details">
                  <h3>{announcement.titlu}</h3>
                  {/* Image Slider */}
                  <div className="photo-slider">
                    <div className="slider">
                      <img
                        className="slide"
                        src={`/photos/an${announcement.id_anunt}.${currentSlide + 1}.png`}  
                        alt={`Property ${announcement.id_anunt} - Image ${currentSlide + 1}`}
                      />
                    </div>

                    {/* Navigation Buttons */}
                    <div className="slider-navigation">
                      <button className="prev" onClick={prevSlide}>Prev</button>
                      <button className="next" onClick={nextSlide}>Next</button>
                    </div>
                  </div>
                  <p>{announcement.descriere}</p>
                  <p>Location: {announcement.locatie}</p>
                  <p>Price: {announcement.pret}$</p>
                  <p>Number of Rooms: {announcement.nr_camere}</p>
                  <p>Floor: {announcement.etaj}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No announcements found.</p>  
          )}
        </div>

        <footer className="footer">
          <div className="container">
            <ul className="footer-links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default SearchProperties;
