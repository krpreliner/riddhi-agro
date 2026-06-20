import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Layout
import Layout from './layouts/Layout';

// Pages
import Home from './pages/Home';
import Manufacturer from './pages/Manufacturer';
import Wholesale from './pages/Wholesale';
import Distributor from './pages/Distributor';
import BulkOrders from './pages/BulkOrders';
import Export from './pages/Export';
import Retail from './pages/Retail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="manufacturer" element={<Manufacturer />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="distributor" element={<Distributor />} />
          <Route path="bulk-orders" element={<BulkOrders />} />
          <Route path="export" element={<Export />} />
          <Route path="retail" element={<Retail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogPost />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
