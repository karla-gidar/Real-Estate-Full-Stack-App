import React from 'react';
import './App.css';
import { Link } from 'react-router-dom';

function TermsOfService() {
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
        <h2>Terms of Service</h2>
        <p>
          By using Elite Residences, you agree to comply with our terms and conditions. Please read them carefully:
        </p>
        <ul>
          <li>Use the platform responsibly and lawfully.</li>
          <li>All property listings are subject to verification.</li>
          <li>We reserve the right to update these terms at any time.</li>
        </ul>
        <p>For more information, contact us via our support page.</p>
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

export default TermsOfService;
