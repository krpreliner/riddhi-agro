import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { Calendar, User, ArrowLeft } from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "image": `https://www.riddhiagro.in${post.image}`,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Riddhi Agro Food Products",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.riddhiagro.in/images/premium_spices_bg_1781883453565.png"
      }
    }
  };

  // Basic markdown-like rendering for the content
  const renderContent = (content) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('## ')) {
        return <h2 key={index} style={{ marginTop: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{paragraph.replace('## ', '')}</h2>;
      }
      return <p key={index} className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.125rem', lineHeight: 1.8 }}>{paragraph}</p>;
    });
  };

  return (
    <>
      <SEO 
        title={post.title}
        description={post.excerpt}
        canonicalUrl={`/blog/${post.id}`}
        schema={schema}
        ogImage={`https://www.riddhiagro.in${post.image}`}
      />
      
      <article className="section-padding" style={{ paddingTop: '100px' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link to="/blog" className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <ArrowLeft size={16} /> Back to Insights
          </Link>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> {post.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} /> {post.author}</span>
          </div>
          
          <h1 className="section-title text-gold" style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>{post.title}</h1>
          
          <img src={post.image} alt={post.title} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px', marginBottom: '3rem', boxShadow: 'var(--shadow-md)' }} loading="lazy" />
          
          <div className="blog-content">
            {renderContent(post.content)}
          </div>
        </div>
      </article>
    </>
  );
};

export default BlogPost;
