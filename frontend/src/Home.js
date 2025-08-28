import React, { useState } from 'react';
import './App.css';
import { Link, useNavigate } from 'react-router-dom';  

function Home() {
  const [searchType, setSearchType] = useState("");
  const [city, setCity] = useState("");
  const navigate = useNavigate();  

  
  const handleSearch = (e) => {
    e.preventDefault(); 

    navigate("/search-properties", {
      state: { searchType, city },
    });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="logo-container">
            <img src="/log.png" alt="Elite Residences Logo" className="logo-img" />
            <h1 className="logo">Elite Residences</h1>
          </div>
          <ul className="nav-links">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/manage-announcements" className="manage-announcements-btn">Manage Announcements</Link></li>
            <li><Link to="/">Logout</Link></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h2>Let us <span className="highlight">Guide you Home</span></h2>
            <form className="search-form" onSubmit={handleSearch}>
              <select
                className="form-select"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="rent">Rent</option>
                <option value="buy">Buy</option>
              </select>
              <input
                type="text"
                placeholder="Enter City"
                className="form-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="search-btn" type="submit">Search Property</button>
            </form>
          </div>
        </div>
      </header>

      {/* Footer */}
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
  );
}

export default Home;
