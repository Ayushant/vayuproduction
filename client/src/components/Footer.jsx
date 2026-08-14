import React from 'react';
import { Instagram, Youtube, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team', href: '#team' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES_LINKS = [
  'Film Production',
  'OTT & Web Series',
  'Ad Films',
  'Story Development',
];

const SOCIALS = [
  { icon: <Instagram size={20} />, href: '#', label: 'Instagram' },
  { icon: <Youtube size={20} />, href: '#', label: 'YouTube' },
  { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
  { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
];

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer" id="footer">
      <div className="container">
        {/* Top */}
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <img
              src="/images/logo.jpeg"
              alt="Vayu Productions"
              className="footer__logo"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div className="footer__logo-fallback" style={{ display: 'none' }}>
              <span className="footer__logo-text">VAYU</span>
              <span className="footer__logo-sub">PRODUCTIONS</span>
            </div>
            <p className="footer__tagline">
              Every Story Starts With The Breath.
            </p>
            <p className="footer__desc">
              A premium creative production house committed to crafting stories that move, inspire, and last.
            </p>
            {/* Socials */}
            <div className="footer__socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} className="footer__social" aria-label={s.label} id={`footer-social-${s.label.toLowerCase()}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer__link"
                    id={`footer-nav-${link.label.toLowerCase().replace(' ', '-')}`}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {SERVICES_LINKS.map((s) => (
                <li key={s}>
                  <span className="footer__link footer__link--static">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand Feel */}
          <div className="footer__col">
            <h4 className="footer__col-title">Our Brand Feel</h4>
            <div className="footer__brand-tags">
              {['Cinematic', 'Premium', 'Creative', 'Trustworthy', 'Modern', 'Story-Driven', 'Professional'].map((tag) => (
                <span key={tag} className="footer__tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <div className="footer__copyright-group">
            <p className="footer__copyright">
              © {new Date().getFullYear()} Vayu Productions. All rights reserved. Stories That Move. Content That Lasts.
            </p>
            <p className="footer__credits">
              Website designed & developed by{' '}
              <a href="https://atkind.com" target="_blank" rel="noopener noreferrer" className="footer__credits-link">
                Atkind
              </a>
            </p>
          </div>
          <button className="footer__scroll-top" onClick={scrollTop} aria-label="Back to top" id="footer-scroll-top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
