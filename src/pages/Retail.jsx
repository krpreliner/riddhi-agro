import React from 'react';
import SEO from '../components/SEO';
import { Store, Tag, Users, ArrowRight } from 'lucide-react';

const Retail = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Papad Supplier for Retailers | Stock Riddhi Agro",
    "description": "Premium papad supplier for modern trade, supermarkets, and local retailers. High margin products with beautiful shelf-ready packaging."
  };

  return (
    <>
      <SEO 
        title="Papad Supplier for Retailers & Supermarkets" 
        description="Premium papad supplier for modern trade, supermarkets, and local retailers. High margin products with beautiful shelf-ready packaging."
        keywords="Papad Supplier for Retailers, Supermarket Papad Supplier, FMCG Retail Products, Grocery Store Papad Supplier, High Margin FMCG Products"
        canonicalUrl="/retail"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/bikaneri_papad_1781883432246.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Retail Partner Program</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Stock your supermarket or grocery store with India's finest handmade papads. Attractive packaging, fast-moving inventory, and happy customers.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <img src="/images/punjabi_papad_1781883409715.png" alt="Retail Papad Supplier" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
            <div>
              <h2 className="section-title">Elevate Your <span className="text-primary">Retail Aisles</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                In the highly competitive retail grocery space, carrying premium, authentic products is what differentiates your store and builds customer loyalty. As a dedicated Papad Supplier for Retailers, Riddhi Agro provides modern trade and general trade stores with a product that practically sells itself.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Our Retail Partner Program is tailored for supermarkets, premium grocery marts, and regional FMCG chains. We understand that shelf space is premium real estate. That's why our papads are packaged in vibrant, high-quality, transparent packaging that highlights the artisanal texture of the product while looking incredibly premium on your shelves.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                With a product line spanning Urad, Moong, Chana, and specialized Bikaneri Masala flavors, you can offer your customers a complete ethnic snack category. Our consistent quality ensures high repeat-purchase rates, while our direct-to-retailer pricing models guarantee excellent profit margins for your store.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Retailer Benefits</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <Tag size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Shelf-Ready Packaging</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Premium, FSSAI-compliant packaging with barcodes, nutritional information, and clear windows that attract modern retail shoppers.
              </p>
            </div>
            <div className="card text-center">
              <Users size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>High Repeat Value</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                The authentic handmade taste creates strong brand loyalty, ensuring your customers return to your store specifically to restock our brand.
              </p>
            </div>
            <div className="card text-center">
              <Store size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Promotional Support</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                We provide shelf talkers, danglers, and occasional consumer promotional schemes (like buy-one-get-one on festivals) to drive retail walk-ins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Stock Your Shelves</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Connect with our retail distribution team to get Riddhi Agro products placed in your store. Available directly or through our regional super-stockists.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919511522305?text=Hello%20Riddhi%20Agro,%20I%20am%20a%20Retailer%20and%20want%20to%20stock%20your%20products." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Contact Sales Team <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Retail;
