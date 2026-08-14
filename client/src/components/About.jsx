import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, Film, Clock } from 'lucide-react';
import './About.css';

const STATS = [
  { icon: <Film size={36} strokeWidth={1.5} />, value: 25, label: 'Projects Completed', suffix: '+' },
  { icon: <Users size={36} strokeWidth={1.5} />, value: 50, label: 'Happy Clients', suffix: '+' },
  { icon: <Award size={36} strokeWidth={1.5} />, value: 15, label: 'Awards & Recognitions', suffix: '+' },
  { icon: <Clock size={36} strokeWidth={1.5} />, value: 5, label: 'Years of Excellence', suffix: '+' },
];

function useCountUp(target, duration = 2000, active = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);

  return count;
}

function StatItem({ stat, active }) {
  const count = useCountUp(stat.value, 1800, active);
  return (
    <div className="about__stat">
      <div className="about__stat-icon">{stat.icon}</div>
      <div className="about__stat-info">
        <div className="about__stat-number">
          {count}<span className="about__stat-suffix">{stat.suffix}</span>
        </div>
        <div className="about__stat-label">{stat.label}</div>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        
        {/* Top Row: Content & Faded Image */}
        <div className="about__top-row">
          {/* Content (Left) */}
          <div className="about__content">
            <span className="section-label">Who We Are</span>
            <h2 className="section-title" style={{ marginBottom: '24px' }}>
              Stories That <span>Move.</span><br />
              Content That Lasts.
            </h2>

            <p className="about__desc">
              Vayu Productions is a full-service production house committed to creating content
              that entertains, inspires and leaves a lasting impact.
            </p>
            <p className="about__desc">
              We believe in the power of storytelling to connect people and create change.
            </p>

            {/* Signature */}
            <div className="about__signature">
              <div className="about__signature-text">Himanshu Vashirav</div>
              <div className="about__signature-title">Founder & Producer</div>
            </div>
          </div>

          {/* Visual (Right) with dissolving edge */}
          <div className="about__visual">
            <img
              src="/images/about_bts_crew_1786684112041.png"
              alt="Vayu Productions Crew"
              className="about__image-faded"
            />
          </div>
        </div>

        {/* Horizontal Stats Bar */}
        <div className="about__stats-bar">
          {STATS.map((stat, i) => (
            <StatItem key={i} stat={stat} active={statsActive} />
          ))}
        </div>

        {/* Footer Branding */}
        <div className="about__footer">
          Backed by <span>Hamara Brand</span>
        </div>

      </div>
    </section>
  );
}
