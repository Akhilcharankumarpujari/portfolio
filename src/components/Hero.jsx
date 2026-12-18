import React from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './Icons';

export default function Hero() {
  const handleProjectsClick = (e) => {
    const target = document.querySelector('#projects');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero">
      <div className="hero-stage">
        {/* LEFT TYPOGRAPHY + DESCRIPTION + CTAs + SOCIAL ROW */}
        <div className="hero-left-col">
          <span className="hero-kicker">{personalInfo.heroLeftLabel}</span>
          <h1 className="hero-title-left">
            {personalInfo.heroLeftLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <p className="hero-bio">{personalInfo.heroBio}</p>

          <div className="hero-cta-wrap">
            <a href={`mailto:${personalInfo.email}`} className="btn-gold">
              Hire Me →
            </a>
            <a href="#projects" className="btn-ghost" onClick={handleProjectsClick}>
              View Projects
            </a>
          </div>

          <div className="hero-social-row" aria-label="Social links">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                download={item.download}
                aria-label={item.label}
                title={item.label}
                className="hero-social-link"
              >
                <SocialIcon name={item.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* CENTER PORTRAIT CUTOUT + FLOATING ORB + RADIAL GLOW */}
        <div className="hero-center-col">
          <div className="hero-orb" aria-hidden="true" />
          <div className="hero-backlight" aria-hidden="true" />
          <div className="hero-cutout-wrap">
            <img
              src={personalInfo.profileCutout}
              alt={personalInfo.fullName}
              className="hero-cutout"
            />
          </div>
        </div>

        {/* RIGHT TYPOGRAPHY (LEFT-ALIGNED) + PILL BADGES */}
        <div className="hero-right-col">
          <span className="hero-kicker">{personalInfo.heroRightLabel}</span>
          <div
            className="hero-title-right"
            aria-label={`${personalInfo.heroRightTop} ${personalInfo.heroRightBottom}`}
          >
            <span className="hero-title-grad">{personalInfo.heroRightTop}</span>
            <span className="hero-title-solid">{personalInfo.heroRightBottom}</span>
          </div>

          <div className="hero-badges">
            {personalInfo.heroBadges.map((badge) => (
              <span
                key={badge.label}
                className={`hero-pill ${badge.variant === 'status' ? 'status' : 'gold'}`}
              >
                {badge.variant === 'status' && <span className="hero-pill-dot" />}
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM-RIGHT 4-POINTED STAR ORNAMENT */}
      <div className="hero-star" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 0L19.4 12.6L32 16L19.4 19.4L16 32L12.6 19.4L0 16L12.6 12.6L16 0Z"
            fill="#F5C542"
          />
        </svg>
      </div>
    </section>
  );
}
