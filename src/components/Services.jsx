import React from 'react';
import { servicesData } from '../data/portfolioData';
import { ServiceIcon } from './Icons';

export default function Services() {
  return (
    <section id="services">
      <div className="sec-eyebrow reveal">What I Do</div>
      <h2 className="sec-title reveal">Services</h2>
      <p className="sec-sub reveal">
        From Generative AI &amp; RAG pipelines to cloud-native backends — here&apos;s how I deliver
        value.
      </p>

      <div className="services-grid">
        {servicesData.map((service, idx) => (
          <div
            key={service.num}
            className={`service-card reveal${idx > 0 ? ` reveal-d${idx}` : ''}`}
          >
            <span className="service-num">{service.num}</span>
            <div className="service-icon">
              <ServiceIcon name={service.icon} />
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
