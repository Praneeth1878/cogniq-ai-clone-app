import React from 'react';
import './Footer.css';

const LINKS = {
  Company: ['About Us', 'Services', 'Our Lab', 'Blogs', 'Careers'],
  Services: ['Customer Service AI', 'No-Show Recovery', 'Inventory AI', 'Custom Solutions', 'Productivity Tools'],
  Products: ['PostGenius AI', 'JobMail AI'],
  Contact: ['hello@cogniqai.ai', 'LinkedIn', 'Twitter / X'],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg width="26" height="26" viewBox="0 0 30 30" fill="none">
              <circle cx="15" cy="15" r="14" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"/>
              <circle cx="10" cy="11" r="2.2" fill="rgba(255,255,255,0.8)"/>
              <circle cx="20" cy="11" r="2.2" fill="rgba(255,255,255,0.8)"/>
              <circle cx="15" cy="20" r="2.2" fill="rgba(255,255,255,0.8)"/>
              <line x1="10" y1="11" x2="15" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
              <line x1="20" y1="11" x2="15" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
              <line x1="10" y1="11" x2="20" y2="11" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
            </svg>
            <span>Cogniq AI</span>
          </div>
          <p className="footer-tagline">
            Your premier AI &amp; Software engineering partner — transforming ideas into reliable,
            high-performance products.
          </p>
          <p className="footer-copy">© {new Date().getFullYear()} Cogniq AI. All rights reserved.</p>
        </div>

        <div className="footer-links">
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group} className="footer-col">
              <h4>{group}</h4>
              {items.map(item => (
                <a key={item} href="#">{item}</a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>Cogniq AI — A division of Cogniq Labs</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
