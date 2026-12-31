import React from 'react';
import type { TechCategory } from '../types/portfolio';
import DottedRow from './DottedRow';
import SectionDivider from './SectionDivider';

interface TechStackSectionProps {
  readonly categories: readonly TechCategory[];
  readonly activeTech: string | null;
  readonly onTechChange: (tech: string | null) => void;
}

const TechStackSection: React.FC<TechStackSectionProps> = ({
  categories,
  activeTech,
  onTechChange,
}) => {
  return (
    <section className="section-block" aria-labelledby="tech-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="tech-heading" className="section-heading">
          Tech Stack
        </h2>
      </div>
      <ul className="dotted-list">
        {categories.map((group) => (
          <DottedRow
            key={group.category}
            label={group.category}
            value={
              <span className="tech-list">
                {group.items.map((tech, idx) => {
                  const isActive = activeTech === tech;
                  return (
                    <React.Fragment key={tech}>
                      <button
                        type="button"
                        className={
                          isActive ? 'tech-item tech-item--active' : 'tech-item'
                        }
                        aria-pressed={isActive}
                        onMouseEnter={() => onTechChange(tech)}
                        onMouseLeave={() => onTechChange(null)}
                        onFocus={() => onTechChange(tech)}
                        onBlur={() => onTechChange(null)}
                        onClick={() => onTechChange(isActive ? null : tech)}
                      >
                        {tech}
                      </button>
                      {idx < group.items.length - 1 && (
                        <span className="tech-comma" aria-hidden="true">
                          ,
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </span>
            }
          />
        ))}
      </ul>
    </section>
  );
};

export default TechStackSection;
