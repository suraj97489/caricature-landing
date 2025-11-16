import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const portfolioItems = [
    { id: 1, image: '/portfolio/img1.jpg', alt: 'Caricature 1' },
    { id: 2, image: '/portfolio/img2.jpg', alt: 'Caricature 2' },
    { id: 3, image: '/portfolio/img3.jpg', alt: 'Caricature 3' },
    { id: 4, image: '/portfolio/img4.jpg', alt: 'Caricature 4' },
    { id: 5, image: '/portfolio/img5.jpg', alt: 'Caricature 5' },
    { id: 6, image: '/portfolio/img6.jpg', alt: 'Caricature 6' },
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <h2 className="portfolio-title">My Work</h2>
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <div key={item.id} className="portfolio-item">
              <img 
                src={item.image} 
                alt={item.alt}
                className="portfolio-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

