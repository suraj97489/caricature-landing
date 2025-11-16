import React from 'react';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Abhijeet Yadav',
      text: 'Suraj made our engagement so special! Guests loved taking home their caricatures instantly.',
    },
    {
      id: 2,
      name: 'Sachin Jarag',
      text: 'Fast, professional, and fun! Perfect addition to our corporate event.',
    },
    {
      id: 3,
      name: 'Anjali Rane',
      text: 'Amazing talent! The caricatures were spot-on and everyone was thrilled.',
    },
    {
      id: 4,
      name: 'Vikram Tipugade',
      text: 'Best decision for our birthday party! Quick sketches that guests will treasure forever.',
    },
  ];

  return (
    <section className="reviews" id="reviews">
      <div className="reviews-container">
        <h2 className="reviews-title">What Customers Say</h2>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-rating">
                ⭐️⭐️⭐️⭐️⭐️
              </div>
              <p className="review-text">"{review.text}"</p>
              <p className="review-author">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

