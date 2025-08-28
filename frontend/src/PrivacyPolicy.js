import React from 'react';
import './App.css';
import { Link } from 'react-router-dom';

function PrivacyPolicy() {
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
        <h2>Privacy Policy</h2>
        <p>
          At Elite Residences, your privacy is our priority. Here's how we protect your data:
        </p>
        <ul>
          <li>We only collect necessary information for account management and service improvement.</li>
          <li>Your data is stored securely and never shared without your consent.</li>
          <li>You can request data deletion or updates at any time.</li>
        </ul>
        <p>For detailed information, please contact us.</p>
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

export default PrivacyPolicy;
