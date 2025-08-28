import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import { Link } from 'react-router-dom';

function ContactUs() {
  const [successMessage, setSuccessMessage] = useState(false); 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const navigate = useNavigate();
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form data being sent:", formData); 

    try {
      const response = await fetch('http://localhost:8081/contact-submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json(); 
      console.log(data); 

      if (response.ok) {
        setSuccessMessage(true); 
        setTimeout(() => {
          navigate('/home'); 
        }, 2000);
      } else {
        throw new Error(data.error || 'Error submitting the form');
      }
    } catch (err) {
      console.error("Error submitting message:", err); 
    }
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

      <div className="page-container">
        <header className="App-header">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you! Feel free to reach out using the form below!</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name" 
              placeholder="Your Name" 
              className="form-input" 
              required
              value={formData.name}
              onChange={handleInputChange}
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email" 
              className="form-input" 
              required
              value={formData.email}
              onChange={handleInputChange}
            />
            <textarea 
              name="message" 
              placeholder="Your Message" 
              className="form-input textarea" 
              required
              value={formData.message}
              onChange={handleInputChange}
            />
            <button type="submit" className="search-btn">Submit</button>
          </form>
          {successMessage && <p className="success-message">Message submitted successfully!</p>} {/* Success message */}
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

export default ContactUs;
