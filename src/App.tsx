import React from 'react';
import './Styles/style.css';
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css'
import Home from './components/Home';
import { Header } from './components/Header';
import Contact from './components/Contact';
import FeatureSection from './components/FeatureSection';
import HotelsSection from './components/HotelsSection';
import TravelSection from './components/TravelSection';
import ActivitySection from './components/ActivitySection';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import HamburgerMenu from './components/Hamburger';
// import Practice from './components/Practice';
// import PrivacyPolicy from './components/PrivacyPolicy';

function App() {
  return (
    <>
    
    <BrowserRouter>
      <Header />
      < HamburgerMenu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contact />} />
      </Routes>
    </BrowserRouter>
    <FeatureSection />
    <HotelsSection />
    <TravelSection />
    <ActivitySection />
    <AboutUs />
    {/* <PrivacyPolicy /> */}
    {/* <Practice /> */}
    <Footer />
    </>
    // <>
    //   <Header />
    //   <Home />
    // </>
  );
}

export default App;
