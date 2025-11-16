import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-wrapper">
          <div className="about-content">
            <p className="about-text">
              I'm Suraj, a portrait artist with 7 years of experience drawing people from all over India.
            </p>
            <p className="about-text">
              After completing thousands of portrait orders, I've now brought that same skill and speed into LIVE caricatures for events.
            </p>
            <p className="about-text">
              I create quick, fun, black & white caricatures that guests can take home instantly — perfect for weddings, engagements, birthdays and corporate events
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-text">7 Years Portrait Art Experience</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-text">1500+ Portrait Orders Delivered Across India</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-text">Fast 5-6 min Caricatures</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="/aboutme.jpg" alt="Suraj - Caricature Artist" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

