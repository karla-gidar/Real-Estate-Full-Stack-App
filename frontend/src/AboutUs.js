import React from 'react';
import './App.css';
import { Link } from 'react-router-dom';
import aboutImage from './about-photo.jpg'; 

function AboutUs() {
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

      <div className="page-container">
        <header className="App-header">
          <h2>About Us</h2>
          <div className="content-container">
            <div className="about-us-container">
              <div className="text-section">
                <p>
                  Welcome to Elite Residences! We specialize in helping you find your dream home, whether you're looking to rent, buy, or sell. 
                  Our mission is to make your real estate journey seamless and enjoyable.
                </p>
                <p>
                  We bring years of experience, a team of dedicated professionals, and cutting-edge technology to deliver the best possible service. 
                </p>
                <p>
                Thank you for trusting us with your real estate needs!
                </p>

              </div>
              <div className="image-section">
                <img src={aboutImage} alt="Elite Residences" className="about-us-image" />
              </div>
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
    </div>
  );
}

export default AboutUs;
