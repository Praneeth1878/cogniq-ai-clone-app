// src/App.js

import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import OurLab from './components/OurLab';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // SERVICES PAGE
  if (currentPage === 'services') {
    return (
      <>
        <Navbar onNavigate={navigate} currentPage={currentPage} />
        <Services onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </>
    );
  }

  // CONTACT PAGE
  if (currentPage === 'contact') {
    return (
      <>
        <Navbar onNavigate={navigate} currentPage={currentPage} />
        <ContactPage />
      </>
    );
  }

  // HOME PAGE
  return (
    <>
      <Navbar onNavigate={navigate} currentPage={currentPage} />

      <main>
        <Hero onNavigate={navigate} />
        <About />
        <Services />
        <Process />
        <OurLab />
        <CTA onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />
    </>
  );
}

export default App;