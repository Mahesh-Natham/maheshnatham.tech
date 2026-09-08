import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="hero-content">
        <span className="hero-badge animate-fade-in-up">Available for work</span>
        <h1 className="hero-title animate-fade-in-up delay-100">
          Hi, I'm <span className="gradient-text">Mahesh</span><br />
          Creative Developer.
        </h1>
        <p className="hero-subtitle animate-fade-in-up delay-200">
          I build premium, engaging, and dynamic web experiences that help brands stand out in the digital landscape.
        </p>
        <div className="hero-actions animate-fade-in-up delay-300">
          <a href="#projects" className="btn btn-primary">
            View My Work <span>→</span>
          </a>
          <a href="#contact" className="btn btn-outline">
            Download CV <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
