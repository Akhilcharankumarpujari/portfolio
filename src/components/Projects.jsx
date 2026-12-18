import React from 'react';
import { projectsData } from '../data/portfolioData';
import { ServiceIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects">
      <div className="sec-eyebrow reveal">Work</div>
      <h2 className="sec-title reveal">Featured Projects</h2>
      <p className="sec-sub reveal">
        Full-stack platforms, Generative AI &amp; RAG systems, and cloud-native infrastructure.
      </p>

      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <div
            key={project.name}
            className={`proj-card${project.featured ? ' featured' : ''}${
              project.wide ? ' wide' : ''
            } reveal${!project.featured && !project.wide && idx % 2 === 0 ? ' reveal-d1' : ''}`}
          >
            <div className="proj-head">
              <div className="proj-icon">
                <ServiceIcon name={project.icon} />
              </div>
              <div className="proj-head-right">
                {project.badge && <span className="proj-badge">{project.badge}</span>}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-repo-link"
                  >
                    Repo ↗
                  </a>
                )}
              </div>
            </div>

            <div className="proj-year">{project.year}</div>
            <div className="proj-name">{project.name}</div>

            <div className="proj-desc">
              {project.featured ? (
                <>
                  {project.descPrefix}
                  <strong>{project.descBold1}</strong>
                  {project.descMiddle}
                  <strong>{project.descBold2}</strong>
                  {project.descSuffix}
                </>
              ) : (
                project.desc
              )}
            </div>

            {project.highlights ? (
              <div className="proj-highlights-row">
                {project.highlights.map((hl) => (
                  <div
                    key={hl.label}
                    className={`proj-highlight${hl.variant === 'amber' ? ' amber' : ''}`}
                  >
                    <div className="proj-highlight-lbl">{hl.label}</div>
                    <div className="proj-highlight-text">{hl.text}</div>
                  </div>
                ))}
              </div>
            ) : (
              project.highlight && (
                <div className="proj-highlight">
                  <div className="proj-highlight-lbl">{project.highlight.label}</div>
                  <div className="proj-highlight-text">{project.highlight.text}</div>
                </div>
              )
            )}

            <div className="proj-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
