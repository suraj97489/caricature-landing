import React from 'react';
import './App.css';
import Hero from './components/Hero';
import Offer from './components/Offer';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Hero />
      <Offer />
      <Services />
      <Portfolio />
      <About />
      <Reviews />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
