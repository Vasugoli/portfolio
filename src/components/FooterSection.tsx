import React from 'react';
import type { PortfolioLink } from '../types/portfolio';
import ExternalLink from './ExternalLink';
import SectionDivider from './SectionDivider';

interface FooterSectionProps {
  readonly copyrightName: string;
  readonly socialLinks: readonly PortfolioLink[];
  readonly resumePath: string;
  readonly onReplayIntro: () => void;
}

const FooterSection: React.FC<FooterSectionProps> = ({
  copyrightName,
  socialLinks,
  resumePath,
  onReplayIntro,
}) => {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <SectionDivider />
      <div className="footer-inner">
        <div className="footer-row">
          <span>
            © {year} {copyrightName}
          </span>
          <button
            type="button"
            className="footer-action"
            onClick={handleBackToTop}
          >
            Back to top ↑
          </button>
        </div>

        <div className="footer-row">
          <nav className="footer-links" aria-label="Footer links">
            {socialLinks.map((link, idx) => (
              <React.Fragment key={link.label}>
                {idx > 0 && (
                  <span className="link-sep" aria-hidden="true">
                    ·
                  </span>
                )}
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </React.Fragment>
            ))}
            <span className="link-sep" aria-hidden="true">
              ·
            </span>
            <ExternalLink href={resumePath}>Resume</ExternalLink>
          </nav>

          <button
            type="button"
            className="footer-action"
            onClick={onReplayIntro}
          >
            Replay intro ↻
          </button>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
