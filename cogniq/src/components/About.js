import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';
 
gsap.registerPlugin(ScrollTrigger);
 
export default function About() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: leftRef.current, start: 'top 80%' }
        }
      );
      gsap.fromTo(rightRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: rightRef.current, start: 'top 80%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);
 
  return (
    <section ref={sectionRef} className="about" id="about-us">
      <div className="container about-inner">
 
        {/* LEFT: purple vertical bar + image */}
        <div ref={leftRef} className="about-image-col">
          <div className="about-purple-bar" />
          <div className="about-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80"
              alt="AI Robot Hand"
              className="about-img"
            />
          </div>
        </div>
 
        {/* RIGHT: text content */}
        <div ref={rightRef} className="about-right">
          <div className="section-badge about-badge">About Us</div>
 
          <p className="about-tagline">
            <strong>Engineering Trust.</strong>
            <span className="accent"> Delivering Intelligence.</span>
          </p>
 
          <h2 className="about-heading">At Cogniq AI</h2>
 
          <p className="about-desc">
            we don't just develop features, we build{' '}
            <span className="accent">full-scale</span> AI systems designed for clarity,
            transparency, and long-term growth. From startups to enterprises, we partner
            with teams that want to innovate without compromising on{' '}
            <strong className="accent">quality</strong>.
          </p>
 
          <button className="btn-primary about-btn">
            Know more about Us
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </button>
        </div>
 
      </div>
    </section>
  );
}
