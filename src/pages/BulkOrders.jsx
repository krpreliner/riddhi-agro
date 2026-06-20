import React from 'react';
import SEO from '../components/SEO';
import { Layers, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

const BulkOrders = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Bulk Papad Supplier | Commercial & B2B Orders",
    "description": "Riddhi Agro supplies premium handmade papads in bulk quantities for caterers, hotels, event managers, and white-label brands across India."
  };

  return (
    <>
      <SEO 
        title="Bulk Papad Supplier | Commercial & B2B Orders" 
        description="Riddhi Agro supplies premium handmade papads in bulk quantities for caterers, hotels, event managers, and white-label brands across India."
        keywords="Bulk Papad Supplier, Buy Papad in Bulk, Papad for Hotels, Commercial Papad Supplier, White Label Papad Manufacturing"
        canonicalUrl="/bulk-orders"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/urad_papad_1781883376347.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Bulk Papad Orders</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Tailored B2B solutions for HoReCa (Hotels, Restaurants, Catering), institutional buyers, and private label brands needing massive volumes with consistent quality.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <img src="/images/chana_papad_1781883419860.png" alt="Bulk Papad Supplier India" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
            <div>
              <h2 className="section-title">Commercial & <span className="text-primary">Institutional Supply</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                When catering to large events, managing a chain of restaurants, or running an institutional kitchen, consistency in taste and reliable supply are non-negotiable. As a premier Bulk Papad Supplier, Riddhi Agro is structured to handle massive commercial orders without ever compromising on our signature handmade quality.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                We offer specialized bulk packaging solutions—from 5kg to 50kg food-grade cartons—designed to minimize breakage and preserve freshness in commercial kitchen environments. Our production capacity, backed by a workforce of over 200 artisans, ensures that even the largest last-minute catering orders are fulfilled promptly.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Additionally, we provide White Label and Private Label manufacturing services. If you are an entrepreneur looking to launch your own brand of premium papads without the overhead of setting up a factory, our bulk supply can be packaged under your brand name, adhering strictly to FSSAI packaging guidelines and your specific recipe requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Why Buy in Bulk from Us?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <Layers size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Commercial Packaging</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Heavy-duty, moisture-resistant bulk packaging designed specifically for the HoReCa sector to reduce waste and optimize storage space.
              </p>
            </div>
            <div className="card text-center">
              <CheckCircle2 size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Customized Recipes</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                For large volume clients and private labels, we offer customized spice blends and sizes to match your specific regional taste profiles.
              </p>
            </div>
            <div className="card text-center">
              <Clock size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{fontSize: '1.25rem'}}>Just-in-Time Delivery</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Scheduled dispatch cycles to ensure you receive fresh stock precisely when your kitchen or warehouse needs it, minimizing your inventory holding costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Request a Bulk Quote</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Let us know your monthly volume requirements, product preferences, and packaging needs. Our B2B specialists will provide a customized commercial quote.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919511522305?text=Hello%20Riddhi%20Agro,%20I%20would%20like%20a%20Quote%20for%20a%20Bulk%20Order." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Request Bulk Order Quote <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default BulkOrders;
