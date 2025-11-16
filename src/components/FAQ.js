import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How long does one caricature take?',
      answer: 'Usually 5-6 minutes per person.',
    },
    {
      question: 'Do you bring all materials?',
      answer: 'Yes, I bring paper and drawing tools. Nothing needed from your side except 2 chairs.',
    },
    {
      question: 'Can you travel outside my city?',
      answer: 'Yes, I travel across Maharashtra. Travel charges depend on the location.',
    },
    {
      question: 'How much is the price?',
      answer: 'Limited period offer ₹2000 for 3 hours (later will be ₹3500).',
    },
    {
      question: 'How do I book you?',
      answer: 'Just send your event date, time, and venue on WhatsApp. I will confirm if I am available for that date. If the slot is free, you can secure the booking by paying a 50% advance.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <h2 className="faq-title">FAQs</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

