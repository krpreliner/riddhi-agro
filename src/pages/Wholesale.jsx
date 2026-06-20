import React from 'react';
import SEO from '../components/SEO';
import { Truck, Percent, PackageOpen, ArrowRight } from 'lucide-react';

const Wholesale = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Wholesale Papad Supplier in India | Bulk Deals",
    "description": "Riddhi Agro is a leading wholesale papad supplier in India. We offer lucrative margins, fresh stock, and pan-India delivery for B2B wholesale buyers."
  };

  return (
    <>
      <SEO 
        title="Wholesale Papad Supplier in India" 
        description="Riddhi Agro is a leading wholesale papad supplier in India. We offer lucrative margins, fresh stock, and pan-India delivery for B2B wholesale buyers."
        keywords="Wholesale Papad Supplier, Papad Wholesale Dealer, Bulk Papad Supplier, Papad Wholesale Market, Wholesale Grocery Supplier India"
        canonicalUrl="/wholesale"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/moong_papad_1781883397045.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Wholesale Papad Supplier</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Elevate your retail or distribution business by partnering with Rajasthan's most trusted wholesale papad dealer. Premium quality, unbeatable margins, and consistent supply.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <img src="/images/chana_papad_1781883419860.png" alt="Wholesale Papad Dealer India" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
            <div>
              <h2 className="section-title">Your Trusted <span className="text-primary">Wholesale Partner</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Navigating the FMCG market requires a reliable supply chain and products that guarantee fast inventory turnover. As a dedicated wholesale papad supplier, Riddhi Agro provides exactly that. We cater exclusively to bulk buyers, regional wholesalers, and large-scale supermarket chains looking to stock premium authentic Rajasthani papads.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Our wholesale program is structured to provide our partners with significant competitive advantages. By purchasing directly from the manufacturer, our wholesale clients enjoy the most lucrative B2B pricing models available in the industry. This factory-direct approach eliminates middlemen, allowing you to maximize your margins while offering a premium product to the end consumer at competitive retail prices.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Furthermore, we understand that product freshness is paramount in the food sector. Our advanced inventory management and rapid dispatch systems ensure that every wholesale shipment leaves our FSSAI-certified facility at peak freshness. Whether you are a papad wholesale dealer in a bustling metropolitan market or managing distribution in Tier 2 cities, our robust logistics network ensures safe, timely, and trackable deliveries across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Wholesale Program Benefits</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <Percent size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>High Profit Margins</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Our tiered wholesale pricing structure is designed to reward volume. Access exclusive bulk discounts that significantly enhance your bottom line compared to dealing with regional sub-distributors.
              </p>
            </div>
            <div className="card text-center">
              <PackageOpen size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Flexible MOQ</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                We accommodate varying business sizes with flexible Minimum Order Quantities (MOQ). Start with smaller test batches and scale up to multi-ton consignments as your market demand grows.
              </p>
            </div>
            <div className="card text-center">
              <Truck size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Pan-India Logistics</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Benefit from our established network of logistics partners. We handle the complexities of freight transport, ensuring your wholesale orders arrive securely packed to prevent transit breakage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Ready to Stock Riddhi Agro?</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Request our latest digital product catalog and wholesale price list. Our B2B sales team is ready to assist you with tailored quotes based on your volume requirements.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919511522305?text=Hello%20Riddhi%20Agro,%20I%20am%20interested%20in%20your%20Wholesale%20Pricing%20and%20Catalog." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Request Wholesale Catalog <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Wholesale;
