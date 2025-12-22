import React from 'react';
import { BrowserRouter } from 'react-router-dom';

// Global Components
import Navigation from './components/Global/Navigation.jsx';
import Footer from './components/Global/Footer.jsx';

// Single Page
import HomePage from './pages/1.Home/HomePage.jsx';

// The main application component - Single Page Portfolio
function App() {
  return (
    <BrowserRouter>
      {/* The navigation bar is a global component */}
      <Navigation />

      {/* Single Page Portfolio Content */}
      <HomePage />

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
