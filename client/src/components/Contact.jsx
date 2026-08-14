import React from 'react';
import './Contact.css';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission would go to server
    alert('Thank you! We\'ll be in touch soon.');
    e.target.reset();
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        {/* Header */}
        <div className="contact__header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">
            Let's Create Something <span>Extraordinary</span>
          </h2>
          <p className="section-subtitle">
            Have a story to tell? A brand to build? A vision to realize? We'd love to hear from you.
          </p>
        </div>

        <div className="contact__inner">
          {/* Left: Info */}
          <div className="contact__info">
            <div className="contact__info-card">
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-desc">
                Reach out to our team and let's start crafting your story together.
              </p>

              <div className="contact__info-list">
                <div className="contact__info-item">
                  <div className="contact__info-icon"><Mail size={20} /></div>
                  <div>
                    <div className="contact__info-label">Email</div>
                    <a href="mailto:hello@vayuproductions.com" className="contact__info-value">
                      hello@vayuproductions.com
                    </a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <div className="contact__info-icon"><Phone size={20} /></div>
                  <div>
                    <div className="contact__info-label">Phone</div>
                    <a href="tel:+919999999999" className="contact__info-value">
                      +91 99999 99999
                    </a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <div className="contact__info-icon"><MapPin size={20} /></div>
                  <div>
                    <div className="contact__info-label">Location</div>
                    <span className="contact__info-value">Mumbai, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              {/* Brand Feel Tags */}
              <div className="contact__brand-tags">
                {['Cinematic', 'Premium', 'Creative', 'Trustworthy', 'Modern', 'Story-Driven'].map(tag => (
                  <span key={tag} className="contact__brand-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
            <div className="contact__form-row">
              <div className="contact__form-group">
                <label htmlFor="contact-name" className="contact__label">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input"
                  placeholder="Himanshu Vashirav"
                  required
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="contact-email" className="contact__label">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input"
                  placeholder="hello@example.com"
                  required
                />
              </div>
            </div>
            <div className="contact__form-group">
              <label htmlFor="contact-subject" className="contact__label">Project Type</label>
              <select id="contact-subject" className="contact__input contact__select" required>
                <option value="">Select a project type...</option>
                <option value="film">Feature Film</option>
                <option value="web-series">OTT / Web Series</option>
                <option value="ad-film">Ad Film / Brand Campaign</option>
                <option value="short-film">Short Film</option>
                <option value="story-dev">Story Development</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="contact__form-group">
              <label htmlFor="contact-message" className="contact__label">Your Message</label>
              <textarea
                id="contact-message"
                className="contact__input contact__textarea"
                placeholder="Tell us about your project, your vision, and how we can bring it to life..."
                rows={6}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary contact__submit" id="contact-submit-btn">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
