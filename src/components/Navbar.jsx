import React, { useEffect, useState } from 'react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#hero" className="nav-logo" onClick={(e) => handleLinkClick(e, '#hero')}>
          {personalInfo.brand}
          <span>.</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a href={`mailto:${personalInfo.email}`} className="nav-hire">
            Hire Me
          </a>
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {navLinks.map((item) => (
          <a key={item.href} href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
            {item.label}
          </a>
        ))}
        <a
          href={`mailto:${personalInfo.email}`}
          className="btn-gold"
          onClick={() => setMenuOpen(false)}
        >
          Hire Me →
        </a>
      </div>
    </>
  );
}
