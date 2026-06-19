import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const faqs = [
    {
      question: "Are Riddhi Agro papads completely handmade?",
      answer: "Yes, 100%. We employ over 200 local women who hand-roll each papad. This traditional method ensures the authentic taste and texture that machines simply cannot replicate."
    },
    {
      question: "Do you supply in bulk for wholesale and distribution?",
      answer: "Absolutely. We are a B2B focused manufacturer and supply in bulk quantities to distributors, wholesalers, and retailers across India. Please use our Inquiry form to request a catalog and bulk pricing."
    },
    {
      question: "Do you provide private labeling or white-label services?",
      answer: "Yes, we offer private labeling services for businesses looking to sell premium quality papads under their own brand name. Contact our sales team for minimum order quantities and terms."
    },
    {
      question: "Are your products FSSAI certified?",
      answer: "Yes, all our products are manufactured under strict hygiene standards and are FSSAI certified (License No. 12221032000921)."
    },
    {
      question: "What is the shelf life of your papads?",
      answer: "When stored in a cool, dry place in airtight packaging, our papads have a shelf life of 4 to 6 months without the use of any artificial preservatives."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq section-padding">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-content">
            <div className="section-header" style={{ textAlign: 'left' }}>
              <span className="section-subtitle">Common Questions</span>
              <h2 className="section-title">Frequently Asked <span className="text-primary">Questions</span></h2>
              <p className="text-muted" style={{ maxWidth: '400px' }}>
                Find answers to common questions about our products, manufacturing process, and B2B services.
              </p>
            </div>
            
            <div className="faq-illustration">
              {/* Abstract element or image */}
              <div className="circle-pattern"></div>
            </div>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`accordion-item ${activeIndex === index ? 'active' : ''}`}
              >
                <button 
                  className="accordion-header" 
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={activeIndex === index}
                >
                  <span className="accordion-title">{faq.question}</span>
                  <span className="accordion-icon">
                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div 
                      className="accordion-collapse"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="accordion-body">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
