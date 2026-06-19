import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import './Quality.css';

const Quality = () => {
  const standards = [
    "Strict sorting of raw pulses and spices",
    "Hygienic traditional hand-rolling process",
    "Natural sun-drying for optimal preservation",
    "No artificial colors or preservatives",
    "Food-grade premium packaging",
    "Regular quality testing batches"
  ];

  return (
    <section className="quality section-padding" id="quality">
      <div className="container">
        <div className="quality-inner glass">
          <div className="quality-content">
            <span className="section-subtitle">Quality Assurance</span>
            <h2 className="section-title">Uncompromising <span className="text-primary">Standards</span></h2>
            
            <p className="quality-desc">
              We take pride in our FSSAI certification (No. 12221032000921) which reflects our commitment to food safety and hygiene. Every batch of Riddhi Agro papads undergoes rigorous quality control to ensure you receive nothing but the best.
            </p>
            
            <ul className="quality-list">
              {standards.map((standard, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <CheckCircle2 size={20} className="text-gold flex-shrink-0" />
                  <span>{standard}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="quality-badge-container">
            <motion.div 
              className="quality-badge"
              initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            >
              <ShieldCheck size={64} className="text-gold" />
              <h3>FSSAI</h3>
              <p>Certified</p>
              <div className="fssai-no">12221032000921</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;
