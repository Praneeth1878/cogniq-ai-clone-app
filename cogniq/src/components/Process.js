import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';
 
gsap.registerPlugin(ScrollTrigger);
 
const REASONS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    title: 'High-Trust Engineering',
    desc: 'Research-backed methods with transparent communication.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><circle cx="11" cy="11" r="3"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    title: 'Built for Scale',
    desc: 'Your product grows without breaking.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20z"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Gen AI Expertise',
    desc: 'Deep experience with LLMs and custom AI.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <path d="M9 9h6M9 12h6M9 15h4"/>
      </svg>
    ),
    title: 'User-Centered Design',
    desc: 'Every feature is intuitive and purposeful.',
  },
];
 
export default function Process() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const cardsRef = useRef([]);
 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );
      gsap.fromTo(cardsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);
 
  return (
    <section ref={sectionRef} className="process" id="process">
      <div className="container process-inner">
 
        {/* LEFT */}
        <div ref={leftRef} className="process-left">
          <h2 className="process-title">WHY CHOOSE US</h2>
          <div className="process-underline" />
          <p className="process-sub">Passion for precision, commitment to quality.</p>
        </div>
 
        {/* RIGHT: 2x2 grid */}
        <div className="process-grid">
          {REASONS.map((r, i) => (
            <div key={i} ref={el => cardsRef.current[i] = el} className="wc-card">
              <div className="wc-icon-box">{r.icon}</div>
              <div className="wc-text">
                <h4 className="wc-title">{r.title}</h4>
                <p className="wc-desc">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
 
      </div>
    </section>
  );
}
