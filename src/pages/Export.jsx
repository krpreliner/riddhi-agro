import React from 'react';
import SEO from '../components/SEO';
import { Globe2, FileCheck2, Ship, ArrowRight } from 'lucide-react';

const Export = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Papad Exporter India | International Shipping",
    "description": "Riddhi Agro exports premium authentic Indian papads worldwide. We handle international compliance, sea/air freight packaging, and custom export orders."
  };

  return (
    <>
      <SEO 
        title="Papad Exporter India | Global Shipping & Wholesale" 
        description="Riddhi Agro exports premium authentic Indian papads worldwide. We handle international compliance, sea/air freight packaging, and custom export orders."
        keywords="Papad Exporter India, Export Quality Papad, Indian Snacks Exporter, Global FMCG Export, Papad Manufacturer Export"
        canonicalUrl="/export"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/premium_spices_bg_1781883453565.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Global Export Services</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Bringing the authentic taste of Rajasthan to the global Indian diaspora and international markets. Export-quality packaging with full regulatory compliance.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="section-title">Taking India's Heritage <span className="text-primary">Global</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                The demand for authentic Indian ethnic foods is surging globally. Supermarkets in the US, UK, Middle East, and Australia require suppliers who can merge traditional authenticity with international food safety standards. Riddhi Agro stands as a premier Papad Exporter in India, bridging this exact gap.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Exporting food products requires rigorous quality control. Our facility is equipped to meet international compliance standards. We select only the highest grade pulses and spices for our export batches. The papads are dehydrated to precise moisture levels, ensuring an extended shelf life crucial for long transit times via sea freight.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                We offer comprehensive export solutions, including specialized sea-worthy packaging that prevents moisture ingress and breakage during long voyages. Whether you are an international importer of Indian groceries, or an FMCG brand abroad looking for white-label manufacturing in India, our export division handles everything from production to port delivery.
              </p>
            </div>
            <div>
              <img src="/images/moong_papad_1781883397045.png" alt="Papad Exporter India" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Our Export Capabilities</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <FileCheck2 size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Export Compliance</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Complete documentation support including Phytosanitary certificates, Certificate of Origin, and FSSAI export clearances to ensure smooth customs clearance.
              </p>
            </div>
            <div className="card text-center">
              <Ship size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Sea-Worthy Packaging</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Specialized multi-layer barrier packaging, shrink-wrapped pallets, and corrugated master cartons designed to withstand humidity and rough handling.
              </p>
            </div>
            <div className="card text-center">
              <Globe2 size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Global Tastes</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                While our recipe is authentically Indian, we can adjust spice levels (mild to extra hot) to suit the palate of the specific demographic in your target country.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Start Importing Today</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Looking to import premium Indian papads to your country? Contact our export division for FOB or CIF pricing, sample requests, and container load details.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919511522305?text=Hello%20Riddhi%20Agro,%20I%20have%20an%20Export%20Inquiry." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Contact Export Division <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Export;
