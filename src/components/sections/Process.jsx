import React from 'react';
import { motion } from 'framer-motion';
import { Search, Utensils, Hand, CheckCircle, Package, Truck } from 'lucide-react';
import './Process.css';

const Process = () => {
  const steps = [
    {
      icon: <Search size={28} />,
      title: 'Raw Material Selection',
      desc: 'We source only the finest pulses and authentic spices from trusted farmers.'
    },
    {
      icon: <Utensils size={28} />,
      title: 'Preparation',
      desc: 'Ingredients are meticulously cleaned, ground, and mixed using traditional recipes.'
    },
    {
      icon: <Hand size={28} />,
      title: 'Handmade Process',
      desc: 'Skilled women artisans hand-roll each papad, ensuring perfect thickness.'
    },
    {
      icon: <CheckCircle size={28} />,
      title: 'Quality Check',
      desc: 'Sun-dried under hygienic conditions and inspected for uniform quality.'
    },
    {
      icon: <Package size={28} />,
      title: 'Packaging',
      desc: 'Sealed in premium, food-grade packaging to preserve freshness and aroma.'
    },
    {
      icon: <Truck size={28} />,
      title: 'Delivery',
      desc: 'Dispatched to distributors and retailers across the country.'
    }
  ];

  return (
    <section className="process section-padding">
      <div className="process-bg-element"></div>
      
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <span className="section-subtitle text-gold">Our Craft</span>
          <h2 className="section-title" style={{ color: '#fff' }}>The Manufacturing <span className="text-gold">Process</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto' }}>
            From farm to table, discover the care and tradition that goes into making every single Riddhi Agro papad.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          <div className="timeline-steps">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                className="timeline-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="timeline-icon glass">
                  {step.icon}
                </div>
                <div className="timeline-content glass">
                  <h4 className="timeline-title">{step.title}</h4>
                  <p className="timeline-desc">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
