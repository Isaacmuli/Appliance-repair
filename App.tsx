import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import StickyContact from './components/StickyContact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <About />
      </main>
      <Footer />
      <StickyContact />
    </div>
  );
};

export default App;