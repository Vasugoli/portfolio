import type { ProjectItem } from '../types/portfolio';

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function projectMatchesTech(
  project: ProjectItem,
  tech: string | null,
): boolean {
  if (!tech) {
    return false;
  }
  const needle = normalize(tech);
  return (
    project.summaryTech.some((item) => normalize(item) === needle) ||
    project.fullStack.some((item) => normalize(item) === needle)
  );
}

export default projectMatchesTech;
