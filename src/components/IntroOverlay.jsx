import React, { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';

const WELCOME_LETTERS = ['W', 'E', 'L', 'C', 'O', 'M', 'E'];

export default function IntroOverlay() {
  const [visibleLetters, setVisibleLetters] = useState(0);
  const [showName, setShowName] = useState(false);
  const [showRole, setShowRole] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    document.body.classList.add('intro-active');
    const timers = [];

    WELCOME_LETTERS.forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          setVisibleLetters((prev) => Math.max(prev, idx + 1));
        }, 200 + idx * 110)
      );
    });

    timers.push(setTimeout(() => setShowName(true), 400));
    timers.push(setTimeout(() => setShowRole(true), 780));

    let rafId = null;
    const totalDur = 1600;
    const startTimer = setTimeout(() => {
      const startTime = performance.now();
      const fillBar = (now) => {
        const p = Math.min((now - startTime) / totalDur, 1);
        setProgress(Math.round(p * 100));
        if (p < 1) rafId = requestAnimationFrame(fillBar);
      };
      rafId = requestAnimationFrame(fillBar);
    }, 500);
    timers.push(startTimer);

    timers.push(
      setTimeout(() => {
        setIsOpen(true);
        document.body.classList.remove('intro-active');
      }, 2600)
    );

    timers.push(
      setTimeout(() => {
        setIsGone(true);
      }, 3700)
    );

    return () => {
      document.body.classList.remove('intro-active');
      timers.forEach(clearTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (isGone) return null;

  return (
    <div id="intro-overlay" className={isOpen ? 'open' : ''} aria-hidden="true">
      <div className="intro-panel top" />
      <div className="intro-panel bot" />

      <div className="intro-stage">
        <div className="intro-corner tl" />
        <div className="intro-corner tr" />
        <div className="intro-corner bl" />
        <div className="intro-corner br" />

        <div className="intro-welcome">
          {WELCOME_LETTERS.map((letter, idx) => (
            <span key={letter + idx} className={idx < visibleLetters ? 'show' : ''}>
              {letter}
            </span>
          ))}
        </div>

        <div className="intro-name-wrap">
          <span className={`intro-name ${showName ? 'show' : ''}`}>
            {personalInfo.firstName}
            <br />
            <span className="stroke-part">{personalInfo.middleName}</span>
          </span>
          <div className={`intro-role ${showRole ? 'show' : ''}`}>
            {personalInfo.shortRole}
          </div>
        </div>

        <div className="intro-progress-wrap">
          <div className="intro-progress-bar">
            <div className="intro-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="intro-progress-pct">{progress}%</div>
        </div>
      </div>
    </div>
  );
}
