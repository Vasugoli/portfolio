import React from 'react';
import type { ProfileRow } from '../types/portfolio';
import DottedRow from './DottedRow';
import LiveClock from './LiveClock';
import SectionDivider from './SectionDivider';

interface ProfileSectionProps {
  readonly rows: readonly ProfileRow[];
}

function renderValueWithPhrases(value: string): React.ReactNode {
  if (!value.includes('Open Source')) {
    return value;
  }
  const [before, after] = value.split('Open Source');
  return (
    <>
      {before}
      <span className="nowrap-phrase">Open Source</span>
      {after}
    </>
  );
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ rows }) => {
  return (
    <section className="section-block" aria-labelledby="profile-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="profile-heading" className="section-heading">
          Profile
        </h2>
      </div>
      <ul className="dotted-list">
        {rows.map((row) => (
          <DottedRow
            key={row.label}
            label={row.label}
            value={
              row.kind === 'clock' ? (
                <LiveClock />
              ) : (
                renderValueWithPhrases(row.value)
              )
            }
            valueClassName={
              row.kind === 'clock' ? 'dotted-row-value--clock' : ''
            }
          />
        ))}
      </ul>
    </section>
  );
};

export default ProfileSection;
