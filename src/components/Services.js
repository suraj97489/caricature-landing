import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2 className="services-title">What I Offer at Events</h2>
        <div className="service-wrapper">
          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3 className="service-title">Traditional Live Caricatures (Black & White)</h3>
            <p className="service-description">
              I draw quick, hand-made black & white caricatures for guests at weddings, engagements, birthdays, corporate events, and more.
            </p>
            <div className="service-highlights">
              <div className="highlight-item">
                <span className="highlight-bullet">•</span>
                <span>5-6 minutes per caricature</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-bullet">•</span>
                <span>i bring my materials(all i need is 2 chairs)</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-bullet">•</span>
                <span>Guests take home their caricature instantly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

