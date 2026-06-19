import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, ShieldCheck, ThumbsUp } from 'lucide-react';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <Leaf size={24} />,
      title: "100% Natural",
      desc: "Premium pulses and natural spices with zero artificial preservatives."
    },
    {
      icon: <Award size={24} />,
      title: "Authentic Recipe",
      desc: "Traditional Rajasthani recipes passed down through generations."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "FSSAI Certified",
      desc: "Strict adherence to hygiene and quality standards (No. 12221032000921)."
    },
    {
      icon: <ThumbsUp size={24} />,
      title: "Handmade Quality",
      desc: "Hand-rolled and sun-dried for the perfect crispiness and taste."
    }
  ];

  return (
    <section className="about section-padding" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Image Side */}
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-image-main">
              <img src="/images/premium_spices_bg_1781883453565.png" alt="Spices and Pulses" />
            </div>
            <div className="about-experience glass">
              <span className="exp-year text-gold">Est.</span>
              <span className="exp-number">2020</span>
              <span className="exp-text">Jodhpur, Rajasthan</span>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-header" style={{ textAlign: 'left' }}>
              <span className="section-subtitle">Our Story</span>
              <h2 className="section-title">Preserving the Heritage of <span className="text-primary">Indian Taste</span></h2>
            </div>
            
            <p className="about-desc">
              Based in the heart of Jodhpur, Rajasthan, Riddhi Agro Food Products is dedicated to bringing you the authentic, traditional flavors of India. We believe that true taste lies in tradition, which is why our papads are exclusively hand-rolled and sun-dried.
            </p>
            <p className="about-desc">
              By rejecting industrial automation in favor of human touch, we not only ensure superior texture and flavor, but also provide meaningful employment to over 200 women from our local community.
            </p>

            <div className="features-grid">
              {features.map((feature, index) => (
                <div className="feature-item" key={index}>
                  <div className="feature-icon">{feature.icon}</div>
                  <div>
                    <h4 className="feature-title">{feature.title}</h4>
                    <p className="feature-desc">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
