import React from 'react';
import { Helmet } from 'react-helmet-async';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Sections
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Products from './components/sections/Products';
import Process from './components/sections/Process';
import WomenEmpowerment from './components/sections/WomenEmpowerment';
import Quality from './components/sections/Quality';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import Inquiry from './components/sections/Inquiry';

function App() {
  return (
    <>
      <Helmet>
        <title>Riddhi Agro Food Products | Premium Papad Manufacturer</title>
        <meta name="description" content="Riddhi Agro Food Products - Manufacturer of premium Urad, Moong, Chana, and Masala papads based in Jodhpur, Rajasthan. Authentic handmade quality, empowering over 200 women." />
        <meta property="og:title" content="Riddhi Agro Food Products | Premium Papad Manufacturer" />
        <meta property="og:description" content="Authentic handmade Rajasthani papads. FSSAI Certified. Discover our premium range." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Products />
        <Process />
        <WomenEmpowerment />
        <Quality />
        <Testimonials />
        <FAQ />
        <Inquiry />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
