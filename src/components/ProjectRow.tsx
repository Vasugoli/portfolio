import React, { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import type { ProjectItem } from '../types/portfolio';
import formatTwoDigits from '../utils/formatCount';
import prefersReducedMotion from '../utils/prefersReducedMotion';
import ExternalLink from './ExternalLink';

interface ProjectRowProps {
  readonly project: ProjectItem;
  readonly index: number;
  readonly isOpen: boolean;
  readonly isHighlighted: boolean;
  readonly isDimmed: boolean;
  readonly showInlinePreview: boolean;
  readonly onToggle: (id: string) => void;
  readonly onPreviewEnter: (project: ProjectItem, el: HTMLElement) => void;
  readonly onPreviewLeave: () => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({
  project,
  index,
  isOpen,
  isHighlighted,
  isDimmed,
  showInlinePreview,
  onToggle,
  onPreviewEnter,
  onPreviewLeave,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelId = `project-panel-${project.id}`;

  useEffect(() => {
    const el = panelRef.current;
    if (!el || !isOpen || prefersReducedMotion()) {
      return;
    }

    const anim = animate(el, {
      opacity: [0, 1],
      translateY: [-6, 0],
      duration: 350,
      ease: 'outCubic',
    });

    return () => {
      anim.cancel();
    };
  }, [isOpen]);

  const itemClasses = [
    'project-item',
    isHighlighted ? 'project-item--highlighted' : '',
    isDimmed ? 'project-item--dimmed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={itemClasses} data-reveal-row="true">
      <button
        ref={triggerRef}
        type="button"
        className="project-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(project.id)}
        onMouseEnter={() => {
          if (triggerRef.current) {
            onPreviewEnter(project, triggerRef.current);
          }
        }}
        onMouseLeave={onPreviewLeave}
        onFocus={() => {
          if (triggerRef.current) {
            onPreviewEnter(project, triggerRef.current);
          }
        }}
        onBlur={onPreviewLeave}
      >
        <span className="project-num" data-reveal-label="true">
          {formatTwoDigits(index + 1)}
        </span>
        <span className="project-name" data-reveal-label="true">
          {project.name}
        </span>
        <span
          className="dotted-leader"
          aria-hidden="true"
          data-reveal-dots="true"
        />
        <span className="project-tech" data-reveal-value="true">
          {project.summaryTech.join(', ')}
        </span>
        <span className="project-toggle" aria-hidden="true">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          ref={panelRef}
          className="disclosure-panel"
          role="region"
          aria-label={`${project.name} details`}
        >
          <p className="project-description">{project.description}</p>
          {showInlinePreview && (
            <div className="project-preview-inline">
              <img
                src={project.previewImage}
                alt={project.previewAlt}
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="project-meta">
            <span className="project-stack">
              Stack: {project.fullStack.join(', ')}
            </span>
            <div className="project-links">
              <ExternalLink href={project.repoUrl}>Source</ExternalLink>
              {project.liveUrl && (
                <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>
              )}
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

export default ProjectRow;
