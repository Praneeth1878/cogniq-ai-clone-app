import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Navbar.css';
 
const Logo = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    {/* Center dot */}
    <circle cx="11" cy="11" r="1.8" fill="#4B2FD4"/>

    {/* 6 spokes like an asterisk */}
    {/* Top */}
    <line x1="11" y1="11" x2="11" y2="2" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Bottom */}
    <line x1="11" y1="11" x2="11" y2="20" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Top-right */}
    <line x1="11" y1="11" x2="19" y2="6" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Bottom-left */}
    <line x1="11" y1="11" x2="3" y2="16" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Top-left */}
    <line x1="11" y1="11" x2="3" y2="6" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Bottom-right */}
    <line x1="11" y1="11" x2="19" y2="16" stroke="#4B2FD4" strokeWidth="1.8" strokeLinecap="round"/>

    {/* Small dots at each spoke tip */}
    <circle cx="11" cy="2" r="1.5" fill="#4B2FD4"/>
    <circle cx="11" cy="20" r="1.5" fill="#4B2FD4"/>
    <circle cx="19" cy="6" r="1.5" fill="#4B2FD4"/>
    <circle cx="3" cy="16" r="1.5" fill="#4B2FD4"/>
    <circle cx="3" cy="6" r="1.5" fill="#4B2FD4"/>
    <circle cx="19" cy="16" r="1.5" fill="#4B2FD4"/>
  </svg>
);
 
const NAV_LINKS = ['Home', 'About Us', 'Services', 'Our Lab', 'Blogs'];
 
export default function Navbar({ onNavigate, currentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const linksRef = useRef([]);
 
  useEffect(() => {
    // Animate navbar on mount
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2 }
    );
    // Stagger links
    gsap.fromTo(linksRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.5 }
    );
  }, []);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
 
  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="logo">
          <Logo />
          <span className="logo-text">Cogniq AI</span>
        </a>
 
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link, i) => (
            <li key={link} ref={el => linksRef.current[i] = el}>
              <a
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                onClick={(e) => {
                  if (link === 'Services') { e.preventDefault(); onNavigate('services'); }
                  else { onNavigate && onNavigate('home'); }
                  setMenuOpen(false);
                }}
                className={currentPage === 'services' && link === 'Services' ? 'active-link' : ''}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
 
        <button className="btn-primary contact-btn" ref={el => linksRef.current[5] = el}>
          Contact Us
        </button>
 
        <button className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
