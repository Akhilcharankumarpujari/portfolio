import React, { useRef } from 'react';
import { aboutData, educationData } from '../data/portfolioData';
import { useAnimatedValue } from '../hooks/useCountUp';

function CounterBox({ item }) {
  const ref = useRef(null);
  const value = useAnimatedValue(ref, { count: item.count, threshold: 0.4 });

  return (
    <div className="counter-box" ref={ref}>
      <span className="counter-num">{value}</span>
      <span className="counter-lbl">{item.label}</span>
    </div>
  );
}

function CodeArrayLine({ name, items, trailingComma = true }) {
  return (
    <div>
      &nbsp;&nbsp;<span className="cp">{name}</span>: [
      {items.map((item, idx) => (
        <React.Fragment key={item}>
          <span className="cv">&quot;{item}&quot;</span>
          {idx < items.length - 1 ? ', ' : ''}
        </React.Fragment>
      ))}
      ]{trailingComma ? ',' : ''}
    </div>
  );
}

export default function About() {
  const { skillsCode } = aboutData;

  return (
    <section id="about">
      <div className="about-grid">
        <div>
          <div className="about-label">{aboutData.eyebrow}</div>
          <h2 className="about-headline reveal">
            {aboutData.headlineTop}
            <br />
            <em>{aboutData.headlineAccent}</em>
          </h2>
          <div className="about-body reveal">
            {aboutData.paragraphs.map((para) => (
              <p key={para.id}>
                {para.segments.map((seg, idx) =>
                  seg.bold ? (
                    <strong key={idx}>{seg.text}</strong>
                  ) : (
                    <React.Fragment key={idx}>{seg.text}</React.Fragment>
                  )
                )}
              </p>
            ))}
          </div>
          <div className="about-counters reveal reveal-d1">
            {aboutData.counters.map((item) => (
              <CounterBox key={item.label} item={item} />
            ))}
          </div>
        </div>

        <div className="about-right-visual reveal reveal-d2">
          <div className="skills-code">
            <div className="code-dots">
              <div className="code-dot r" />
              <div className="code-dot y" />
              <div className="code-dot g" />
            </div>
            <div>
              <span className="ck">const</span> <span className="cp">akhil</span> = {'{'}
            </div>
            <div>
              &nbsp;&nbsp;<span className="cp">role</span>:{' '}
              <span className="cv">&quot;{skillsCode.role}&quot;</span>,
            </div>
            <CodeArrayLine name="languages" items={skillsCode.languages} />
            <CodeArrayLine name="backend" items={skillsCode.backend} />
            <CodeArrayLine name="frontend" items={skillsCode.frontend} />
            <CodeArrayLine name="databases" items={skillsCode.databases} />
            <CodeArrayLine name="cloudDevOps" items={skillsCode.cloudDevOps} />
            <CodeArrayLine name="ai" items={skillsCode.ai} />
            <CodeArrayLine name="coreCS" items={skillsCode.coreCS} />
            <CodeArrayLine name="tools" items={skillsCode.tools} />
            <div>
              &nbsp;&nbsp;<span className="cp">available</span>:{' '}
              <span className="cs">{String(skillsCode.available)}</span>
            </div>
            <div>{'}'};</div>
          </div>
        </div>
      </div>

      <div className="edu-grid reveal reveal-d2">
        {educationData.map((edu) => (
          <div className="edu-card" key={edu.degree}>
            <div className="edu-period">{edu.period}</div>
            <div className="edu-degree">{edu.degree}</div>
            <div className="edu-school">{edu.school}</div>
            <div className="edu-score">{edu.score}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
