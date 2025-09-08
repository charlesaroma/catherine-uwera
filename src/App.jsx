import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Global Components
import Navigation from './components/Global/Navigation.jsx';
import Footer from './components/Global/Footer.jsx';

// Page Components
import HomePage from './pages/1.Home/HomePage.jsx';
import BioPage from './pages/2.Bio/BioPage.jsx';
import GalleryPage from './pages/3.Gallery/GalleryPage.jsx';
import ContactPage from './pages/4.Contact/ContactPage.jsx';

// The main application component that sets up the routing for the portfolio.
function App() {
  return (
    <BrowserRouter>
      {/* The navigation bar is a global component that appears on all pages. */}
      <Navigation />
      
      {/* The Routes component defines the different pages of the application. */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bio" element={<BioPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      {/* The footer is another global component that appears on all pages. */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
