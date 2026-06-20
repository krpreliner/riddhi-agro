import React from 'react';
import SEO from '../components/SEO';

// Sections
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Products from '../components/sections/Products';
import Process from '../components/sections/Process';
import WomenEmpowerment from '../components/sections/WomenEmpowerment';
import Quality from '../components/sections/Quality';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import Inquiry from '../components/sections/Inquiry';

const Home = () => {
  // LocalBusiness and Organization Schema
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "name": "Riddhi Agro Food Products",
        "url": "https://www.riddhiagro.in",
        "logo": "https://www.riddhiagro.in/images/premium_spices_bg_1781883453565.png",
        "description": "Premium quality traditional Indian papads manufactured with authentic recipes and the finest ingredients since 2020.",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9511522305",
          "contactType": "sales",
          "availableLanguage": ["English", "Hindi"]
        }
      },
      {
        "@type": "LocalBusiness",
        "name": "Riddhi Agro Food Products",
        "image": "https://www.riddhiagro.in/images/premium_spices_bg_1781883453565.png",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Jodhpur",
          "addressRegion": "Rajasthan",
          "addressCountry": "IN"
        },
        "telephone": "+91-9511522305"
      }
    ]
  };

  return (
    <>
      <SEO 
        title="Premium Papad Manufacturer in Jodhpur" 
        description="Riddhi Agro Food Products - Manufacturer of premium Urad, Moong, Chana, and Masala papads based in Jodhpur, Rajasthan. Authentic handmade quality, empowering over 200 women."
        keywords="Papad Manufacturer in India, Wholesale Papad Supplier, Bulk Papad Supplier, Jodhpur Papad, Urad Papad Manufacturer, Masala Papad"
        canonicalUrl="/"
        schema={schema}
      />
      
      <Hero />
      <About />
      <Products />
      <Process />
      <WomenEmpowerment />
      <Quality />
      <Testimonials />
      <FAQ />
      <Inquiry />
    </>
  );
};

export default Home;
