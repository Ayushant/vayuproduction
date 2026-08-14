import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const headlineRef = useRef(null);

  useEffect(() => {
    const words = headlineRef.current?.querySelectorAll('.hero__word');
    words?.forEach((word, i) => {
      word.style.animationDelay = `${i * 0.12}s`;
    });
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      {/* Background Decorations */}
      <div className="hero__bg-decoration hero__bg-decoration--1" />
      <div className="hero__bg-decoration hero__bg-decoration--2" />

      <div className="container hero__inner">
        {/* Left: Content */}
        <div className="hero__content">

          <h1 className="hero__headline" ref={headlineRef}>
            {'EVERY STORY'.split(' ').map((word, i) => (
              <span key={i} className="hero__line">
                {'EVERY STORY'.split(' ').length === 1 ? null : null}
              </span>
            ))}
            <span className="hero__line hero__line--dark">
              {'EVERY'.split('').map((char, i) => (
                <span key={i} className="hero__char">{char}</span>
              ))}
            </span>
            <span className="hero__line hero__line--dark">
              {'STORY'.split('').map((char, i) => (
                <span key={i} className="hero__char">{char}</span>
              ))}
            </span>
            <span className="hero__line hero__line--dark">
              {'STARTS WITH'.split('').map((char, i) => (
                <span key={i} className="hero__char">{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </span>
            <span className="hero__line hero__line--orange">
              {'THE BREATH.'.split('').map((char, i) => (
                <span key={i} className="hero__char">{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </span>
          </h1>

          <p className="hero__subtext">
            Vayu Productions is a creative production house crafting powerful stories
            for the big screen, web, and beyond.
          </p>

          <div className="hero__actions">
            <button className="btn btn-primary hero__btn" onClick={scrollToProjects} id="hero-explore-btn">
              Explore Our Work
              <ArrowRight size={18} />
            </button>
            <button
              className="hero__play-btn"
              id="hero-showreel-btn"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="hero__play-icon">
                <Play size={16} fill="currentColor" />
              </span>
              <span>Our Story</span>
            </button>
          </div>

          {/* Mini Stats */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">25<span className="hero__stat-plus">+</span></span>
              <span className="hero__stat-label">Projects</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">50<span className="hero__stat-plus">+</span></span>
              <span className="hero__stat-label">Clients</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">15<span className="hero__stat-plus">+</span></span>
              <span className="hero__stat-label">Awards</span>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="hero__visual">
          <div className="hero__image-frame">
            <img
              src="/images/ChatGPT Image Aug 14, 2026, 01_31_51 PM.png"
              alt="Vayu Productions Director's Chair with Clapperboard"
              className="hero__image"
            />
            <div className="hero__image-overlay" />
          </div>

          {/* Decoration dots */}
          <div className="hero__dot-grid">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="hero__dot" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
