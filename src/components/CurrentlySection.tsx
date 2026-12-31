import React from 'react';
import type { CurrentlyRow } from '../types/portfolio';
import DottedRow from './DottedRow';
import SectionDivider from './SectionDivider';

interface CurrentlySectionProps {
  readonly rows: readonly CurrentlyRow[];
}

const CurrentlySection: React.FC<CurrentlySectionProps> = ({ rows }) => {
  return (
    <section className="section-block" aria-labelledby="currently-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="currently-heading" className="section-heading">
          Currently
        </h2>
      </div>
      <ul className="dotted-list">
        {rows.map((row) => (
          <DottedRow key={row.label} label={row.label} value={row.value} />
        ))}
      </ul>
    </section>
  );
};

export default CurrentlySection;
