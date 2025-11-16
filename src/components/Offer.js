import React from 'react';
import './Offer.css';

const Offer = () => {
  const whatsappNumber = '8484845040'; // Same WhatsApp number from Hero

  return (
    <section className="offer" id="offer">
      <div className="offer-container">
        <h2 className="offer-title">Limited Period Offer</h2>
        <div className="offer-box">
          <div className="offer-pricing">
            <div className="price-regular">
              <span className="price-label">Regular Price:</span>
              <span className="price-value">₹3500 per event</span>
            </div>
            <div className="price-offer">
              <span className="offer-badge">Special Offer</span>
              <span className="price-label">Limited Time:</span>
              <span className="price-value">₹2000 for 3 hours</span>
            </div>
          </div>
          <a 
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="offer-button"
          >
            Book on WhatsApp
          </a>
          <p className="offer-note">Only valid for first few bookings this month.</p>
        </div>
      </div>
    </section>
  );
};

export default Offer;

