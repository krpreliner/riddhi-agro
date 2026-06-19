import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      
      {/* Fallback to premium generated food/spice background */}
      <div 
        className="hero-background" 
        style={{ backgroundImage: 'url(/images/premium_spices_bg_1781883453565.png)' }}
      ></div>

      <div className="container hero-container">
        <motion.div 
          className="hero-content glass"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Authentic Taste, Premium Quality
          </motion.span>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Crafting India's Finest <span className="text-gold">Traditional Papads</span>
          </motion.h1>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Experience the authentic taste of Rajasthan. Hand-rolled, sun-dried, and made with the highest quality pulses and spices since 2020.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <a href="#products" className="btn btn-gold">
              Explore Products <ArrowRight size={18} />
            </a>
            <a href="#about" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
              <Play size={18} /> Our Story
            </a>
          </motion.div>
        </motion.div>

        {/* Floating Stats */}
        <motion.div 
          className="hero-stats"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <div className="stat-card glass">
            <h3 className="stat-number text-gold">200+</h3>
            <p className="stat-label">Women Empowered</p>
          </div>
          <div className="stat-card glass">
            <h3 className="stat-number text-gold">100%</h3>
            <p className="stat-label">Handmade</p>
          </div>
          <div className="stat-card glass">
            <h3 className="stat-number text-gold">FSSAI</h3>
            <p className="stat-label">Certified Quality</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
