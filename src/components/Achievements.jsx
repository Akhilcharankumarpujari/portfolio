import React from 'react';
import { achievementsData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="work">
      <div className="sec-eyebrow reveal">Recognition</div>
      <h2 className="sec-title reveal">Achievements</h2>
      <p className="sec-sub reveal">
        Hackathons, robotics expos, cloud credentials, and consistent algorithmic problem solving.
      </p>

      <div className="work-grid">
        {achievementsData.map((item, idx) => (
          <div
            key={item.title}
            className={`work-card reveal${idx % 2 === 1 ? ' reveal-d1' : ''}`}
          >
            {item.image ? (
              <img src={item.image} alt={item.alt} className="work-card-img" />
            ) : (
              <div className={`work-card-bg ${item.accent || 'gold'}`}>
                <span className="work-card-badge-text">{item.badgeText}</span>
              </div>
            )}
            <div className="work-card-info">
              <div className="work-card-org">{item.org}</div>
              <div className="work-card-title">{item.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
