import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import WhyChooseUs from './components/WhyChooseUs';
import AboutUs from './components/AboutUs';
import ImageCollage from './components/ImageCollage';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import FooterBanner from './components/FooterBanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <WhyChooseUs />
        <ImageCollage />
        <AboutUs />
        <Portfolio />
        <Testimonials />
      </main>
      <FooterBanner />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
