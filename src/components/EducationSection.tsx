import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import type { EducationItem } from '../types/portfolio';
import prefersReducedMotion from '../utils/prefersReducedMotion';
import SectionDivider from './SectionDivider';

interface EducationSectionProps {
  readonly items: readonly EducationItem[];
}

const EducationSection: React.FC<EducationSectionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || !openId || prefersReducedMotion()) {
      return;
    }

    const anim = animate(el, {
      opacity: [0, 1],
      translateY: [-4, 0],
      duration: 300,
      ease: 'outCubic',
    });

    return () => {
      anim.cancel();
    };
  }, [openId]);

  return (
    <section className="section-block" aria-labelledby="education-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="education-heading" className="section-heading">
          Education
        </h2>
      </div>

      <ul className="dotted-list">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `edu-panel-${item.id}`;
          return (
            <li key={item.id} data-reveal-row="true">
              <button
                type="button"
                className="edu-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="edu-institution" data-reveal-label="true">
                  {item.institution}
                </span>
                <span
                  className="dotted-leader"
                  aria-hidden="true"
                  data-reveal-dots="true"
                />
                <span className="edu-year" data-reveal-value="true">
                  {item.expectedGraduation}
                </span>
                <span className="project-toggle" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <p className="edu-location">{item.location}</p>

              {isOpen && (
                <div
                  id={panelId}
                  ref={panelRef}
                  className="edu-panel"
                  role="region"
                  aria-label={`${item.institution} details`}
                >
                  <p>{item.cgpa}</p>
                  <p>{item.detailsNote}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default EducationSection;
