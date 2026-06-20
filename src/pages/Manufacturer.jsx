import React from 'react';
import SEO from '../components/SEO';
import { ShieldCheck, Target, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Manufacturer = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Leading Papad Manufacturer in India | Riddhi Agro",
    "description": "Discover Riddhi Agro, a premier papad manufacturer in India. We produce authentic Urad, Moong, and Masala papads using traditional methods and FSSAI certified facilities."
  };

  return (
    <>
      <SEO 
        title="Leading Papad Manufacturer in India" 
        description="Discover Riddhi Agro, a premier papad manufacturer in India. We produce authentic Urad, Moong, and Masala papads using traditional methods and FSSAI certified facilities."
        keywords="Papad Manufacturer in India, Papad Factory India, Udad Papad Manufacturer, Indian Papad Maker, Traditional Papad Manufacturing"
        canonicalUrl="/manufacturer"
        schema={schema}
      />
      
      {/* Page Header */}
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/premium_spices_bg_1781883453565.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Premium Papad Manufacturer in India</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Rooted in the royal city of Jodhpur, Rajasthan, Riddhi Agro is your trusted partner for authentic, handmade Indian papads. 
            We blend tradition with modern food safety to deliver unparalleled taste globally.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="section-title">The Essence of <span className="text-primary">Authentic Manufacturing</span></h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                As a leading papad manufacturer in India, we understand that the secret to a perfect papad lies in its ingredients and the method of preparation. Since 2020, Riddhi Agro has been committed to preserving the age-old culinary traditions of Rajasthan while operating a state-of-the-art manufacturing facility that meets stringent FSSAI standards.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Our expansive factory in Jodhpur is designed to optimize hygiene without compromising on the artisanal quality of our products. Unlike fully mechanized facilities that alter the authentic texture of papad, our manufacturing process relies on the skilled hands of over 200 local women. These artisans meticulously hand-roll each batch, ensuring the classic crispness and authentic flavor profile that machines simply cannot replicate.
              </p>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                We source only the finest pulses—premium Urad dal, Moong dal, and Chana—directly from trusted farmers across the country. Our spices, including the famed Mathaniya chili and aromatic cumin, are stone-ground in-house to retain their essential oils. This rigorous selection process allows us to proudly claim our position as a top-tier Udad papad manufacturer and Masala papad manufacturer in the competitive Indian market.
              </p>
            </div>
            <div>
              <img src="/images/urad_papad_1781883376347.png" alt="Papad Manufacturing Facility India" className="rounded-image" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding glass">
        <div className="container">
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Why Choose Our Manufacturing Facility?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card text-center">
              <ShieldCheck size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>FSSAI Certified Quality</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                Our operations strictly adhere to FSSAI (License No. 12221032000921) guidelines. We conduct regular audits, maintain immaculate hygiene, and utilize food-grade packaging to guarantee 100% safety and prolonged shelf life.
              </p>
            </div>
            <div className="card text-center">
              <Award size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Unadulterated Ingredients</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                We believe in purity. Our papads contain absolutely no artificial preservatives, colors, or MSG. Every bite you take is a testament to natural, wholesome ingredients sourced sustainably.
              </p>
            </div>
            <div className="card text-center">
              <Target size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h3>Scalable Production</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>
                While we champion handmade quality, our organized supply chain and massive artisan network allow us to scale production efficiently, ensuring timely delivery for multi-ton bulk orders nationwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="section-title">Comprehensive B2B Solutions</h2>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>
              We don't just manufacture papads; we build successful partnerships. Whether you are looking for an established brand to distribute, or require private label/white-label manufacturing for your own supermarket chain, our factory is equipped to handle your unique business requirements. Our pan-India logistics network ensures that your inventory is replenished swiftly and securely.
            </p>
            <p className="text-muted" style={{ marginBottom: '3rem' }}>
              By partnering with an integrated papad factory like Riddhi Agro, you bypass middlemen and secure factory-direct pricing, thereby maximizing your profit margins while offering your customers an elite product.
            </p>
            
            <Link to="/wholesale" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Get Wholesale Price List <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Manufacturer;
