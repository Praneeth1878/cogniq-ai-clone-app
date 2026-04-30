import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Services.css';

export default function Services({ onNavigate }) {
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.13,
          ease: 'power3.out',
          delay: 0.1
        }
      );
    }
  }, []);

  return (
    <div className="sp-page">

      {/* HERO SECTION */}
      <section className="sp-hero">

        <div className="sp-grid" aria-hidden="true">
          {Array.from({ length: 80 }).map((_, i) => (
            <div key={i} className="sp-grid-cell" />
          ))}
        </div>

        {[
          { top: '20%', left: '4%' },
          { top: '55%', left: '18%' },
          { bottom: '20%', left: '5%' },
          { top: '15%', right: '4%' },
          { top: '60%', right: '5%' },
          { bottom: '18%', right: '18%' },
          { top: '35%', left: '32%' },
          { bottom: '35%', right: '32%' }
        ].map((pos, i) => (
          <span key={i} className="sp-plus" style={pos}>+</span>
        ))}

        <div className="container sp-hero-content" ref={heroRef}>
          <div className="sp-badge">AI Solutions Partner</div>

          <h1 className="sp-hero-title">
            If You Can Imagine It,<br />
            <span className="sp-accent">We Can Build It.</span>
          </h1>

          <p className="sp-hero-sub">
            From customer service automation to predictive analytics —{' '}
            we engineer{' '}
            <strong>measurable business outcomes</strong>{' '}
            tailored to your needs.
          </p>

          <button
            className="btn-primary sp-hero-btn"
            onClick={() => onNavigate && onNavigate('contact')}
          >
            Discuss Your Vision →
          </button>
        </div>

        <div className="sp-chevron">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6c3ff5"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

      </section>

      {/* WHY PARTNER SECTION */}
      <section className="why-section">

        <h2 className="why-title">WHY PARTNER WITH COGNIQ AI</h2>
        <div className="why-line" />

        <div className="why-grid">

          {/* Card 1 */}
          <div className="why-card">
            <div className="why-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>
              </svg>
            </div>
            <h3>Engineering Excellence</h3>
            <p>
              We don't use templates. Every solution is custom-engineered
              for your specific workflows, data, and goals. We build
              high-performance systems from the ground up.
            </p>
          </div>

          {/* Card 2 */}
          <div className="why-card">
            <div className="why-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7"/>
                <circle cx="11" cy="11" r="3"/>
                <line x1="16.5" y1="16.5" x2="22" y2="22"/>
              </svg>
            </div>
            <h3>Measurable Outcomes</h3>
            <p>
              We focus on ROI from day one. Every project is designed
              to deliver quantifiable business impact, from cost saving
              to revenue growth.
            </p>
          </div>

          {/* Card 3 */}
          <div className="why-card">
            <div className="why-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <h3>End-to-End Partnership</h3>
            <p>
              From initial strategy to full-scale deployment and long-term
              optimization — we stay with you through every stage of the AI journey.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
