import React from 'react';
import './Hero.css';

const Hero = () => {
  // Replace these with your actual phone numbers
  const whatsappNumber = '8484845040'; // Replace with your WhatsApp number
  const phoneNumber = '8484845040'; // Replace with your phone number

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Live Caricatures That Make Your Event Unforgettable</h1>
          <p className="hero-subtitle">Guests get a fun, personalised caricature they can take home instantly.</p>
          <div className="hero-buttons">
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button hero-button-whatsapp"
            >
              WhatsApp
            </a>
            <a 
              href={`tel:${phoneNumber}`}
              className="hero-button hero-button-call"
            >
              Call
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/hero.jpg" alt="Caricature illustration" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

