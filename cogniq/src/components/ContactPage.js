// src/components/ContactPage.js

import React from 'react';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-badge">Contact us</div>

        <h1 className="contact-title">Reach out to us</h1>

        <p className="contact-subtitle">
          Ready to build something amazing? Share your vision and let's create
          the perfect AI solutions together. We'll get back to you within 24 hours.
        </p>
      </section>

      {/* FORM SECTION */}
      <section className="contact-box">
        <div className="contact-image">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
            alt="AI Chip"
          />
        </div>

        <div className="contact-form-area">
          <h2>HAVE A PROJECT IN MIND OR NEED MORE INFO?</h2>

          <div className="line"></div>

          <p>
            Fill out the form below and our team will get back to you shortly
          </p>

          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />

          <select>
            <option>Select your subject</option>
            <option>AI Development</option>
            <option>Web Development</option>
            <option>Automation</option>
          </select>

          <textarea
            rows="5"
            placeholder="Tell us about your project or question...."
          ></textarea>

          <button>Submit →</button>

          <div className="mail">
            Prefer email? <span>team@cogniqai.ai</span>
          </div>
        </div>
      </section>

    </div>
  );
}