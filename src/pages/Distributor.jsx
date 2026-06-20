import React from 'react';
import SEO from '../components/SEO';
import { MapPin, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Distributor = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Papad Distributor India | Partner with Riddhi Agro",
    "description": "Become a recognized papad distributor in India with Riddhi Agro. We provide exclusive territorial rights, marketing support, and high ROI for our distribution partners."
  };

  return (
    <>
      <SEO 
        title="Papad Distributor India | Exclusive Opportunities" 
        description="Become a recognized papad distributor in India with Riddhi Agro. We provide exclusive territorial rights, marketing support, and high ROI for our distribution partners."
        keywords="Papad Distributor India, Distributor Opportunities, FMCG Distributorship, Papad Distribution Network, FMCG Business Opportunity"
        canonicalUrl="/distributor"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/punjabi_papad_1781883409715.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Distributor Opportunities</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Build a highly profitable FMCG business. Partner with Riddhi Agro and become the exclusive papad distributor for your region.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="section-title">Join Our Growing <span className="text-primary">Pan-India Network</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                The Indian FMCG sector, particularly traditional savory snacks, continues to witness exponential growth. Riddhi Agro is expanding its footprint and actively seeking driven entrepreneurs and established agencies to join our network as official regional distributors.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                When you become a Papad Distributor in India for Riddhi Agro, you are not just buying products to resell; you are securing a localized monopoly for a premium brand. We grant exclusive territorial rights to our primary super-stockists and regional distributors, ensuring that your market efforts translate directly into your profits without internal brand competition.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                We believe in growing together. Our distributor support program goes beyond product supply. We provide extensive marketing collateral, POS (Point of Sale) materials, and digital brand building to generate pull-demand in your specific territory. From market penetration strategies to handling bulk logistics, our dedicated B2B team supports our distributors at every step to ensure a high Return on Investment (ROI).
              </p>
            </div>
            <div>
              <img src="/images/bikaneri_papad_1781883432246.png" alt="Papad Distributor India" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Why Become a Distributor?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <MapPin size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Exclusive Territories</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Secure exclusive distribution rights for your city or district. Protect your margins and build a massive localized retail network without fear of cross-selling.
              </p>
            </div>
            <div className="card text-center">
              <TrendingUp size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>High ROI & Margins</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                FMCG requires volume, and volume requires margins. Our distributor pricing structure is aggressively designed to provide the highest ROI in the traditional snack category.
              </p>
            </div>
            <div className="card text-center">
              <Briefcase size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Marketing Support</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Receive comprehensive support including banners, danglers, sample kits for retailers, and local digital marketing assistance to establish brand dominance in your area.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Apply for Distributorship</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            We are currently appointing Super Stockists and Distributors across major Indian cities. Connect with our network expansion team today to check territory availability.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919511522305?text=Hello%20Riddhi%20Agro,%20I%20want%20to%20apply%20for%20Distributorship%20in%20my%20city." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Become a Distributor <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Distributor;
