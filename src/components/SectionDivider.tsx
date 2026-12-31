import React from 'react';

interface SectionDividerProps {
  readonly className?: string;
}

const SectionDivider: React.FC<SectionDividerProps> = ({ className = '' }) => {
  const combined = className ? `section-divider ${className}` : 'section-divider';
  return <hr className={combined} data-reveal-rule="true" />;
};

export default SectionDivider;
