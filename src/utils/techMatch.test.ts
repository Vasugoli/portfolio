import { describe, expect, it } from 'vitest';
import type { ProjectItem } from '../types/portfolio';
import projectMatchesTech from './techMatch';

const sampleProject: ProjectItem = {
  id: 'demo',
  name: 'Demo',
  summaryTech: ['React', 'TypeScript'],
  fullStack: ['React', 'TypeScript', 'MongoDB'],
  description: 'Example',
  repoUrl: 'https://github.com/example/demo',
  previewImage: '/previews/demo.svg',
  previewAlt: 'Demo preview',
};

describe('projectMatchesTech', () => {
  it('matches case-insensitively in summary and full stack', () => {
    expect(projectMatchesTech(sampleProject, 'react')).toBe(true);
    expect(projectMatchesTech(sampleProject, 'MongoDB')).toBe(true);
  });

  it('returns false when tech is null or not present', () => {
    expect(projectMatchesTech(sampleProject, null)).toBe(false);
    expect(projectMatchesTech(sampleProject, 'Flask')).toBe(false);
  });
});
