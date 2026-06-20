import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import './Products.css';

const Products = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Urad', 'Moong', 'Chana', 'Masala'];

  const products = [
    {
      id: 1,
      name: 'Premium Urad Papad',
      category: 'Urad',
      image: '/images/urad_papad_1781883376347.png',
      desc: 'Hand-rolled traditional Urad dal papad with authentic Rajasthani taste.',
      tag: 'Best Seller'
    },
    {
      id: 2,
      name: 'Moong Special Papad',
      category: 'Moong',
      image: '/images/moong_papad_1781883397045.png',
      desc: 'Light and crispy Moong dal papad, perfect for everyday meals.',
      tag: 'Healthy Choice'
    },
    {
      id: 3,
      name: 'Punjabi Masala Papad',
      category: 'Masala',
      image: '/images/punjabi_papad_1781883409715.png',
      desc: 'Spicy and flavorful papad infused with premium Punjabi spices.',
      tag: 'Spicy'
    },
    {
      id: 4,
      name: 'Chana Garlic Papad',
      category: 'Chana',
      image: '/images/chana_papad_1781883419860.png',
      desc: 'Rich Chana dal base with a hint of roasted garlic.',
      tag: 'New'
    },
    {
      id: 5,
      name: 'Shyam Bikaneri Papad',
      category: 'Masala',
      image: '/images/bikaneri_papad_1781883432246.png',
      desc: 'The iconic Bikaneri flavor, crafted to perfection in Jodhpur.',
      tag: ''
    },
    {
      id: 6,
      name: 'Mini Urad Papad',
      category: 'Urad',
      image: '/images/urad_papad_1781883376347.png',
      desc: 'Bite-sized Urad papads, great as a snack or appetizer.',
      tag: ''
    }
  ];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(product => product.category === filter);

  return (
    <section className="products section-padding" id="products">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Offerings</span>
          <h2 className="section-title">Explore Our <span className="text-primary">Premium Range</span></h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Discover our collection of hand-crafted papads made with the finest ingredients and traditional recipes.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="product-filters">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          className="product-grid"
          layout
        >
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              className="product-card card"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <div className="product-image-container">
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <img src={product.image} alt={`${product.name} - Wholesale Papad Supplier India`} className="product-image" loading="lazy" />
                
                {/* Hover Overlay */}
                <div className="product-overlay">
                  <button className="btn btn-primary btn-icon" title="Quick View">
                    <Eye size={18} />
                  </button>
                  <a href="#contact" className="btn btn-gold btn-icon" title="Inquire Now">
                    <ShoppingBag size={18} />
                  </a>
                </div>
              </div>
              
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center" style={{ marginTop: '3rem' }}>
          <a href="#contact" className="btn btn-outline">Request Bulk Catalog</a>
        </div>
      </div>
    </section>
  );
};

export default Products;
