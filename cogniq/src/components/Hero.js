// src/components/Hero.js

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.css';

const GRID_COLS = 12;
const GRID_ROWS = 7;

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const floatsRef = useRef([]);
  const plusesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0, skewY: 3 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.9, ease: 'power4.out' }
      )
        .fromTo(
          subRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current.children,
          { y: 24, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: 'back.out(1.4)'
          },
          '-=0.4'
        );

      gsap.fromTo(
        floatsRef.current,
        { scale: 0, opacity: 0, rotation: -10 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: 'back.out(1.7)',
          delay: 1
        }
      );

      floatsRef.current.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -12 : -16,
          duration: 3 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.4
        });
      });

      gsap.fromTo(
        plusesRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 0.45,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power2.out',
          delay: 1.2
        }
      );

      plusesRef.current.forEach((el, i) => {
        gsap.to(el, {
          opacity: 0.15,
          duration: 1.8 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const plusPositions = [
    { top: '18%', left: '3%' },
    { top: '52%', left: '17%' },
    { bottom: '22%', left: '4%' },
    { top: '14%', right: '3%' },
    { top: '58%', right: '4%' },
    { bottom: '18%', right: '17%' },
    { top: '30%', left: '30%' },
    { bottom: '38%', right: '30%' }
  ];

  return (
    <section ref={sectionRef} className="hero" id="home">
      <div className="hero-grid" aria-hidden="true">
        {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, i) => (
          <div key={i} className="grid-cell" />
        ))}
      </div>

      {plusPositions.map((pos, i) => (
        <span
          key={i}
          ref={(el) => (plusesRef.current[i] = el)}
          className="plus-mark"
          style={pos}
        >
          +
        </span>
      ))}

      <div
        ref={(el) => (floatsRef.current[0] = el)}
        className="float-card float-bulb"
      >
        💡
      </div>

      <div
        ref={(el) => (floatsRef.current[1] = el)}
        className="float-card float-target"
      >
        🎯
      </div>

      <div
        ref={(el) => (floatsRef.current[2] = el)}
        className="float-card float-spark"
      >
        ✨
      </div>

      <div className="container hero-content">
        <h1 ref={titleRef} className="hero-title">
          Building <span className="accent">Intelligent</span>,
          <br />
          scalable AI solutions
          <br />
          for the <span className="accent-2">Next Generation</span>
        </h1>

        <p ref={subRef} className="hero-sub">
          Your premier AI &amp; Software engineering partner — transforming
          ideas into reliable, high-performance products.
        </p>

        <div ref={ctaRef} className="hero-cta">
          <button
            className="btn-outline"
            onClick={() => onNavigate('services')}
          >
            Explore our services
          </button>

          <button
            className="btn-primary"
            onClick={() => onNavigate('contact')}
          >
            Book a Strategy Call

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}