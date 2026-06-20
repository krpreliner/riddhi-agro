import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { ArrowRight, Calendar, User } from 'lucide-react';

const Blog = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Riddhi Agro B2B Insights & Blog",
    "description": "Insights, guides, and trends in the Indian papad manufacturing and wholesale industry.",
    "url": "https://www.riddhiagro.in/blog"
  };

  return (
    <>
      <SEO 
        title="FMCG Industry Insights & Papad Business Blog" 
        description="Read the latest insights on papad manufacturing, wholesale distribution, and FMCG export trends from Riddhi Agro."
        keywords="Papad Business Blog, FMCG Industry Insights, Wholesale Business Tips, Indian Snacks Industry"
        canonicalUrl="/blog"
        schema={schema}
      />
      
      <section className="page-hero" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url(/images/premium_spices_bg_1781883453565.png) center/cover' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h1 className="section-title text-gold">Industry Insights & Blog</h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Expert guides and articles on papad manufacturing, wholesale distribution, and FMCG trends.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {blogPosts.map((post) => (
              <article key={post.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <img src={post.image} alt={post.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} loading="lazy" />
                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={14} /> {post.date}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={14} /> {post.author}</span>
                  </div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{post.title}</h2>
                  <p className="text-muted" style={{ marginBottom: '1.5rem', flex: 1 }}>{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} className="text-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                    Read Article <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
