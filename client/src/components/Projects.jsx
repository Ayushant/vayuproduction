import React, { useState, useEffect } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import './Projects.css';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'films', label: 'Films' },
  { key: 'web-series', label: 'Web Series' },
  { key: 'ad-films', label: 'Ad Films' },
  { key: 'in-development', label: 'In Development' },
];

const ALL_PROJECTS = [
  {
    id: 1,
    title: 'The Last Chapter',
    type: 'films',
    genre: 'Drama',
    year: 2025,
    label: 'FEATURE FILM',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_35_12 PM.png',
    description: 'One man. One choice. Changes everything.',
  },
  {
    id: 2,
    title: 'Shadows Within',
    type: 'web-series',
    genre: 'Thriller',
    year: 2024,
    label: 'WEB SERIES',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_42_31 PM.png',
    description: 'Six souls, one secret, and a darkness that binds them all.',
  },
  {
    id: 3,
    title: 'Ride of Freedom',
    type: 'films',
    genre: 'Action',
    year: 2025,
    label: 'SHORT FILM',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_47_12 PM.png',
    description: 'On the open road, freedom has a price.',
  },
  {
    id: 4,
    title: 'Ignite the Spark',
    type: 'ad-films',
    genre: 'Brand Campaign',
    year: 2025,
    label: 'AD FILM',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_50_39 PM.png',
    description: 'A brand campaign that set the imagination on fire.',
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [projects, setProjects] = useState(ALL_PROJECTS);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => {
      if (activeFilter === 'all') {
        setProjects(ALL_PROJECTS);
      } else {
        setProjects(ALL_PROJECTS.filter(p => p.type === activeFilter));
      }
      setAnimating(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  return (
    <section id="projects" className="section section--gray projects">
      <div className="container">
        {/* Header */}
        <div className="projects__header">
          <div>
            <span className="section-label">Our Work</span>
            <h2 className="section-title">
              Projects That Speak <span>Louder</span>
            </h2>
            <p className="section-subtitle">
              From feature films to digital series, every project is a journey of passion,
              creativity and excellence.
            </p>
          </div>
          <button
            className="btn btn-secondary projects__view-all"
            id="projects-view-all-btn"
            onClick={() => setActiveFilter('all')}
          >
            View All Projects
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="projects__filters" role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`projects__filter ${activeFilter === f.key ? 'projects__filter--active' : ''}`}
              onClick={() => setActiveFilter(f.key)}
              id={`filter-${f.key}`}
              role="tab"
              aria-selected={activeFilter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={`projects__grid ${animating ? 'projects__grid--animating' : ''}`}>
          {projects.length === 0 ? (
            <div className="projects__empty">
              <span>🎬</span>
              <p>Projects in development — stay tuned!</p>
            </div>
          ) : (
            projects.map((project, i) => (
              <div
                key={project.id}
                className="project-card"
                id={`project-${project.id}`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="project-card__image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.label}`}
                    className="project-card__image"
                    loading="lazy"
                  />
                  <div className="project-card__overlay">
                    <div className="project-card__overlay-content">
                      <p className="project-card__desc">{project.description}</p>
                      <button className="project-card__link" id={`project-view-${project.id}`}>
                        <ExternalLink size={16} />
                        View Project
                      </button>
                    </div>
                  </div>
                  <div className="project-card__label">{project.label}</div>
                </div>
                <div className="project-card__info">
                  <h3 className="project-card__title">{project.title}</h3>
                  <div className="project-card__meta">
                    <span className="project-card__genre">{project.genre}</span>
                    <span className="project-card__divider">|</span>
                    <span className="project-card__year">{project.year}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
