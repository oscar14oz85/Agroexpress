import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Productos from './sections/Productos';
import Servicios from './sections/Servicios';
import CTABanner from './sections/CTABanner';
import Contacto from './sections/Contacto';
import Footer from './sections/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F0' }}>
      <Header />
      <main>
        <Hero />
        <Productos />
        <Servicios />
        <CTABanner />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
};

export default App;
