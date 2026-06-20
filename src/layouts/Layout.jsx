import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

const Layout = () => {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Layout;
