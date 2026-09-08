import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <div className="contact-wrapper glass">
        <div className="contact-info">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
            Let's create something <br />
            <span className="gradient-text">extraordinary.</span>
          </h2>
          <p className="contact-description">
            I'm currently available for freelance work and open to new opportunities. 
            If you have a project that needs some creative magic, let's talk.
          </p>
          
          <div className="contact-links">
            <a href="mailto:hello@example.com" className="contact-item">
              <div className="icon-wrapper">✉</div>
              <span>mahesh@example.com</span>
            </a>
            <div className="social-links">
              <a href="#" aria-label="GitHub">GitHub</a>
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="Twitter">Twitter</a>
            </div>
          </div>
        </div>
        
        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="4" placeholder="Tell me about your project..."></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
