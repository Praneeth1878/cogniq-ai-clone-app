import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CTA.css';
 
gsap.registerPlugin(ScrollTrigger);
 
export default function CTA() {
  const sectionRef = useRef(null);
  const bannerRef = useRef(null);
  const imageCardRef = useRef(null);
 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(bannerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: bannerRef.current, start: 'top 88%' }
        }
      );
      gsap.fromTo(imageCardRef.current,
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { trigger: imageCardRef.current, start: 'top 85%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);
 
  return (
    <section ref={sectionRef} className="cta-section">
 
      {/* ── Top banner — full width, no container ── */}
      <div ref={bannerRef} className="cta-banner">
        <div className="cta-banner-left">
          <div className="cta-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <div className="cta-banner-text">
            <h3 className="cta-banner-title">Unlock AI Potential</h3>
            <p className="cta-banner-sub">Discover how we can transform your operations</p>
          </div>
        </div>
        <button className="cta-explore-btn">
          Explore Solutions &nbsp;→
        </button>
      </div>
 
      {/* ── White gap ── */}
      <div className="cta-gap" />
 
      {/* ── Image card — inside container ── */}
      <div className="container">
        <div ref={imageCardRef} className="cta-image-card">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80"
            alt="Team collaborating"
            className="cta-bg-img"
          />
          <div className="cta-img-overlay" />
          <div className="cta-img-content">
            <h2 className="cta-img-title">Ready to transform Your Workflow?</h2>
            <p className="cta-img-sub">
              Let's build a clear, actionable roadmap to solve your biggest operational challenges with AI
            </p>
            <button className="btn-primary cta-img-btn">
              Book a Strategy Call &nbsp;→
            </button>
          </div>
        </div>
      </div>
 
    </section>
  );
}