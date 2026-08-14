import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';
import './Team.css';

const TEAM = [
  {
    id: 1,
    name: 'Himanshu Vashirav',
    role: 'Founder & Producer',
    bio: 'A visionary storyteller with over a decade of experience in cinematic production. Himanshu drives the creative and business vision of Vayu Productions.',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_56_40 PM.png',
    socials: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 2,
    name: 'Bharat Vashirav',
    role: 'Creative Director',
    bio: 'With an eye for cinematic detail, Bharat shapes the visual identity of every production, ensuring each frame tells a powerful story.',
    image: '/images/ChatGPT Image Aug 14, 2026, 01_58_55 PM.png',
    socials: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Producer',
    bio: 'Priya orchestrates productions from pre-production to delivery, ensuring every project runs on time and exceeds expectations.',
    image: '/images/ChatGPT Image Aug 14, 2026, 02_01_28 PM.png',
    socials: { instagram: '#', linkedin: '#' },
  },
  {
    id: 4,
    name: 'Rohit Mehta',
    role: 'Head of Production',
    bio: 'Rohit leads the production floor with precision and passion, coordinating crews and technology to bring scripts to life.',
    image: '/images/ChatGPT Image Aug 14, 2026, 02_02_43 PM.png',
    socials: { instagram: '#', linkedin: '#', twitter: '#' },
  },
];

export default function Team() {
  return (
    <section id="team" className="section team">
      <div className="container">
        {/* Header */}
        <div className="team__header">
          <div>
            <span className="section-label">Our Strength</span>
            <h2 className="section-title">
              The Team Behind <span>The Stories</span>
            </h2>
            <p className="section-subtitle">
              A passionate team of storytellers, creators and visionaries dedicated to crafting content that inspires and entertains.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="team__grid">
          {TEAM.map((member, i) => (
            <div
              key={member.id}
              className="team-card"
              id={`team-member-${member.id}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Photo */}
              <div className="team-card__photo-wrap">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role} at Vayu Productions`}
                  className="team-card__photo"
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="team-card__overlay">
                  <p className="team-card__bio">{member.bio}</p>
                  <div className="team-card__socials">
                    {member.socials.instagram && (
                      <a href={member.socials.instagram} className="team-card__social-link" aria-label="Instagram" id={`team-ig-${member.id}`}>
                        <Instagram size={18} />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className="team-card__social-link" aria-label="LinkedIn" id={`team-li-${member.id}`}>
                        <Linkedin size={18} />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a href={member.socials.twitter} className="team-card__social-link" aria-label="Twitter" id={`team-tw-${member.id}`}>
                        <Twitter size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="team-card__info">
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <div className="team-card__line" />
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="team__quote">
          <div className="team__quote-mark team__quote-mark--open">"</div>
          <blockquote className="team__quote-text">
            Great stories are not written by one, they're brought to life by many.
          </blockquote>
          <div className="team__quote-mark team__quote-mark--close">"</div>
        </div>
      </div>
    </section>
  );
}
