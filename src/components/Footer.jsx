import React from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer>
      <div className="footer-text">{personalInfo.footerTagline}</div>
      <div className="footer-links">
        {socialLinks
          .filter((item) => item.id !== 'resume')
          .map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
            >
              {item.label}
            </a>
          ))}
      </div>
    </footer>
  );
}
