import React from 'react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectPreviewProps {
  readonly project: ProjectItem | null;
  readonly position: { readonly x: number; readonly y: number } | null;
  readonly visible: boolean;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  project,
  position,
  visible,
}) => {
  if (!project || !position) {
    return null;
  }

  return (
    <div
      className={
        visible
          ? 'floating-preview floating-preview--visible'
          : 'floating-preview'
      }
      style={{
        transform: visible
          ? `translate3d(${position.x}px, ${position.y}px, 0)`
          : `translate3d(${position.x}px, ${position.y + 6}px, 0)`,
      }}
      aria-hidden="true"
    >
      <img
        src={project.previewImage}
        alt={project.previewAlt}
        width={240}
        height={150}
        loading="lazy"
        decoding="async"
      />
      <div className="floating-preview-caption">{project.name}</div>
    </div>
  );
};

export default ProjectPreview;
