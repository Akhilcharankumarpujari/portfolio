import React from 'react';
import { certificationsData } from '../data/portfolioData';
import { ServiceIcon } from './Icons';

export default function Certifications() {
  return (
    <section id="certs">
      <div className="sec-eyebrow reveal">Credentials</div>
      <h2 className="sec-title reveal">Certifications</h2>
      <p className="sec-sub reveal">Industry-recognized cloud and programming credentials.</p>

      <div className="certs-list">
        {certificationsData.map((cert, idx) => (
          <div
            key={cert.title}
            className={`cert-item reveal${idx > 0 ? ` reveal-d${idx}` : ''}`}
          >
            <div className="cert-icon">
              <ServiceIcon name={cert.icon} />
            </div>
            <div className="cert-body">
              <div className="cert-title">{cert.title}</div>
              <div className="cert-issuer">{cert.issuer}</div>
              <div className="cert-desc">{cert.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
