import React from 'react';
import { Film, Monitor, Megaphone, BookOpen } from 'lucide-react';
import './Services.css';

const services = [
  {
    id: 'film-production',
    icon: <Film size={32} />,
    title: 'Film Production',
    subtitle: 'Cinematic Stories',
    description: 'Cinematic stories brought to life on the big screen. From concept to final cut, we produce compelling films that leave a lasting impact.',
    tag: 'Feature Films · Short Films',
  },
  {
    id: 'ott-web-series',
    icon: <Monitor size={32} />,
    title: 'OTT & Web Series',
    subtitle: 'Digital Platforms',
    description: 'Engaging content for digital platforms, crafted for the streaming era. We create binge-worthy narratives for OTT audiences.',
    tag: 'Netflix · Prime · Hotstar',
  },
  {
    id: 'ad-films',
    icon: <Megaphone size={32} />,
    title: 'Ad Films',
    subtitle: 'Creative Campaigns',
    description: 'Creative campaigns that connect brands with audiences. High-impact advertising films that tell your brand story memorably.',
    tag: 'TVC · Digital · Brand',
  },
  {
    id: 'story-development',
    icon: <BookOpen size={32} />,
    title: 'Story Development',
    subtitle: 'Ideas That Inspire',
    description: 'Ideas that inspire stories that stay. We develop original screenplays, adapt existing IP, and help creators shape their vision.',
    tag: 'Screenplay · IP · Research',
  },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        {/* Header */}
        <div className="services__header">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">
            Crafting Stories Across <span>Every Medium</span>
          </h2>
          <p className="section-subtitle">
            From feature films to digital content, Vayu Productions delivers premium storytelling across all platforms with cinematic excellence.
          </p>
        </div>

        {/* Cards */}
        <div className="services__grid">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="service-card"
              id={`service-card-${service.id}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="service-card__icon-wrap">
                {service.icon}
              </div>
              <div className="service-card__content">
                <div className="service-card__tag">{service.tag}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__subtitle">{service.subtitle}</p>
                <p className="service-card__desc">{service.description}</p>
              </div>
              <div className="service-card__arrow">→</div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="services__banner">
          <div className="services__banner-text">
            <span className="services__banner-label">Backed by Excellence</span>
            <p>Every project is a journey of passion, creativity and excellence.</p>
          </div>
          <button
            className="btn btn-primary"
            id="services-contact-btn"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
