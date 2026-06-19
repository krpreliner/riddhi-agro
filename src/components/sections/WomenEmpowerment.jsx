import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart } from 'lucide-react';
import './WomenEmpowerment.css';

const WomenEmpowerment = () => {
  return (
    <section className="empowerment section-padding">
      <div className="container">
        <div className="empowerment-grid">
          {/* Content Side */}
          <motion.div 
            className="empowerment-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              <span className="section-subtitle">Our Social Impact</span>
              <h2 className="section-title">Empowering <span className="text-primary">Women</span>, Building Community</h2>
            </div>
            
            <p className="empowerment-desc">
              At Riddhi Agro, we believe that true business success is measured by the positive impact on the community. Since our inception, we have been committed to creating sustainable livelihood opportunities for local women in Jodhpur.
            </p>
            <p className="empowerment-desc">
              By insisting on the traditional hand-rolling method instead of adopting fully automated machinery, we currently employ <strong>over 200 women</strong>. This not only preserves the authentic taste of our papads but also provides financial independence and empowerment to our artisans.
            </p>

            <div className="empowerment-stats">
              <div className="emp-stat">
                <div className="emp-icon"><Users size={24} /></div>
                <div>
                  <h4 className="emp-num text-primary">200+</h4>
                  <p className="emp-label">Women Artisans</p>
                </div>
              </div>
              <div className="emp-stat">
                <div className="emp-icon"><Heart size={24} /></div>
                <div>
                  <h4 className="emp-num text-primary">100%</h4>
                  <p className="emp-label">Fair Wages</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div 
            className="empowerment-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1582298538104-fe2e74c878f4?q=80&w=1000" 
              alt="Women working together" 
              className="empowerment-image"
            />
            <div className="empowerment-quote glass">
              "When you empower a woman, you empower a whole family."
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WomenEmpowerment;
