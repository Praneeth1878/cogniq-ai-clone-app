import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './OurLab.css';
 
gsap.registerPlugin(ScrollTrigger);
 
const STEPS = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    desc: 'Understand challenges and design a strategic AI roadmap.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  },
  {
    num: '02',
    title: 'Design & Prototype',
    desc: 'Detailed wireframes and interactive prototypes.',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
  },
  {
    num: '03',
    title: 'Development & Testing',
    desc: 'Rigorous testing and continuous collaboration.',
    img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80',
  },
  {
    num: '04',
    title: 'Launch & Growth',
    desc: 'Deploy and optimize for continued success.',
    img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
  },
];
 
export default function OurLab() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7, stagger: 0.13, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);
 
  return (
    <section ref={sectionRef} className="our-lab" id="our-lab">
      <div className="container">
 
        {/* Header */}
        <div className="lab-header">
          <div className="lab-header-left">
            <h2 className="lab-title">OUR PROCESS</h2>
            <div className="lab-underline" />
          </div>
          <p className="lab-subtitle">From concept to creation, seamlessly.</p>
        </div>
 
        {/* 2x2 image grid */}
        <div className="lab-grid">
          {STEPS.map((s, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="lab-card"
            >
              <img src={s.img} alt={s.title} className="lab-card-img" />
              <div className="lab-card-overlay" />
              <div className="lab-num-badge">{s.num}</div>
              <div className="lab-card-content">
                <h3 className="lab-card-title">{s.title}</h3>
                <p className="lab-card-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
 
      </div>
    </section>
  );
}
