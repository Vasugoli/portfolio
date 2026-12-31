import React, { useEffect, useRef, useState } from 'react';
import type { PortfolioLink } from '../types/portfolio';
import copyText from '../utils/copyText';
import DottedRow from './DottedRow';
import ExternalLink from './ExternalLink';
import SectionDivider from './SectionDivider';

interface ContactSectionProps {
  readonly email: string;
  readonly resumePath: string;
  readonly socialLinks: readonly PortfolioLink[];
}

const ContactSection: React.FC<ContactSectionProps> = ({
  email,
  resumePath,
  socialLinks,
}) => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyText(email);
    setCopyState(ok ? 'copied' : 'failed');
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2000);
  };

  return (
    <section className="section-block" aria-labelledby="contact-heading">
      <SectionDivider />
      <div className="section-heading-row">
        <h2 id="contact-heading" className="section-heading">
          Contact
        </h2>
      </div>

      <ul className="dotted-list">
        <DottedRow
          label="Email"
          value={
            <span className="contact-email-group">
              <a href={`mailto:${email}`}>{email}</a>
              <button
                type="button"
                onClick={handleCopy}
                className={
                  copyState === 'copied'
                    ? 'copy-button copy-button--copied'
                    : 'copy-button'
                }
                aria-label="Copy email address"
              >
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'failed'
                    ? 'Failed'
                    : 'Copy'}
              </button>
              <span className="copy-status" role="status" aria-live="polite">
                {copyState === 'copied'
                  ? 'Email address copied to clipboard.'
                  : copyState === 'failed'
                    ? 'Could not copy email address.'
                    : ''}
              </span>
            </span>
          }
        />

        {socialLinks.map((link) => (
          <DottedRow
            key={link.label}
            label={link.label}
            value={
              <ExternalLink href={link.href}>
                {link.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              </ExternalLink>
            }
          />
        ))}

        <DottedRow
          label="Resume"
          value={
            <ExternalLink href={resumePath} download>
              Download PDF
            </ExternalLink>
          }
        />
      </ul>
    </section>
  );
};

export default ContactSection;
