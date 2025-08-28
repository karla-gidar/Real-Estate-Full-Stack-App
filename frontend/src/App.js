import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup';
import Home from './Home';
import AboutUs from './AboutUs';
import ContactUs from './contact_us';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import SearchProperties from './SearchProperties';  
import UpdateDeleteAnnouncement from "./manageannouncements";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login and Signup Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Home Route */}
        <Route path="/home" element={<Home />} />

        {/* Search Properties Route */}
        <Route path="/search-properties" element={<SearchProperties />} /> 

        {/* Additional Pages */}
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/manage-announcements" element={<UpdateDeleteAnnouncement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
