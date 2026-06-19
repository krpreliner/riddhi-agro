import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Distributor, Jaipur",
      content: "We have been distributing Riddhi Agro papads for two years now. The quality consistency is remarkable, and the market response has been overwhelmingly positive. Their packaging ensures zero breakage during transit.",
      rating: 5
    },
    {
      id: 2,
      name: "Meena Sharma",
      role: "Retailer, Delhi",
      content: "The Masala Papad is our best-seller. Customers specifically ask for the Riddhi brand because of the authentic Rajasthani taste. The handmade texture makes a huge difference compared to machine-made alternatives.",
      rating: 5
    },
    {
      id: 3,
      name: "Vikram Singh",
      role: "Wholesaler, Ahmedabad",
      content: "Professional team and timely deliveries. What impressed me the most is their hygiene standards and FSSAI compliance. It's a premium product that practically sells itself.",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Client Success</span>
          <h2 className="section-title">What Our <span className="text-primary">Partners Say</span></h2>
        </div>

        <div className="testimonial-slider">
          <div className="slider-controls">
            <button className="slider-btn" onClick={prevTestimonial} aria-label="Previous">
              <ChevronLeft size={24} />
            </button>
          </div>

          <div className="testimonial-content-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="testimonial-card glass"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Quote size={48} className="quote-icon" />
                
                <div className="stars">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                
                <p className="testimonial-text">
                  "{testimonials[currentIndex].content}"
                </p>
                
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonials[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="author-name">{testimonials[currentIndex].name}</h4>
                    <p className="author-role">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="slider-dots">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  className={`dot ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="slider-controls">
            <button className="slider-btn" onClick={nextTestimonial} aria-label="Next">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
