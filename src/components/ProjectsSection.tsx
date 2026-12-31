import React, { useCallback, useEffect, useState } from 'react';
import type { ProjectItem } from '../types/portfolio';
import formatTwoDigits from '../utils/formatCount';
import projectMatchesTech from '../utils/techMatch';
import ExternalLink from './ExternalLink';
import ProjectPreview from './ProjectPreview';
import ProjectRow from './ProjectRow';
import SectionDivider from './SectionDivider';

interface ProjectsSectionProps {
  readonly projects: readonly ProjectItem[];
  readonly repositoriesUrl: string;
  readonly activeTech: string | null;
}

const PREVIEW_WIDTH = 240;
const PREVIEW_GAP = 28;
const COLUMN_WIDTH = 640;

function hasOuterMarginForPreview(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const supportsFineHover =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true;
  if (!supportsFineHover) {
    return false;
  }
  const sideMargin = (window.innerWidth - COLUMN_WIDTH) / 2;
  return sideMargin >= PREVIEW_WIDTH + PREVIEW_GAP + 12;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  repositoriesUrl,
  activeTech,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );
  const [previewPos, setPreviewPos] = useState<{
    readonly x: number;
    readonly y: number;
  } | null>(null);
  const [canFloatPreview, setCanFloatPreview] = useState<boolean>(() =>
    hasOuterMarginForPreview(),
  );

  useEffect(() => {
    const update = () => {
      setCanFloatPreview(hasOuterMarginForPreview());
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
    setPreviewProject(null);
  }, []);

  const handlePreviewEnter = useCallback(
    (project: ProjectItem, el: HTMLElement) => {
      if (!canFloatPreview || openId === project.id) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const leftPos = Math.max(16, rect.left - PREVIEW_WIDTH - PREVIEW_GAP);
      const maxTop = Math.max(16, window.innerHeight - 196);
      const topPos = Math.min(maxTop, Math.max(16, rect.top - 24));

      setPreviewProject(project);
      setPreviewPos({ x: leftPos, y: topPos });
    },
    [canFloatPreview, openId],
  );

  const handlePreviewLeave = useCallback(() => {
    setPreviewProject(null);
  }, []);

  return (
    <section className="section-block" aria-labelledby="projects-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="projects-heading" className="section-heading">
          Selected Projects
        </h2>
        <span className="section-count">({formatTwoDigits(projects.length)})</span>
      </div>

      <ul className="projects-list">
        {projects.map((project, index) => {
          const matches = projectMatchesTech(project, activeTech);
          const isOpen = openId === project.id;
          return (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              isOpen={isOpen}
              isHighlighted={activeTech !== null && matches}
              isDimmed={activeTech !== null && !matches}
              showInlinePreview={!canFloatPreview || isOpen}
              onToggle={handleToggle}
              onPreviewEnter={handlePreviewEnter}
              onPreviewLeave={handlePreviewLeave}
            />
          );
        })}
      </ul>

      <p className="projects-more">
        <ExternalLink href={repositoriesUrl}>View all projects</ExternalLink>
      </p>

      <ProjectPreview
        project={previewProject}
        position={previewPos}
        visible={canFloatPreview && previewProject !== null && openId !== previewProject.id}
      />
    </section>
  );
};

export default ProjectsSection;
