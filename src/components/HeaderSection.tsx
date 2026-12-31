import React from 'react';
import type { PortfolioData } from '../types/portfolio';
import type { Theme } from '../utils/theme';
import ExternalLink from './ExternalLink';
import ThemeToggle from './ThemeToggle';

interface HeaderSectionProps {
  readonly data: PortfolioData;
  readonly theme: Theme;
  readonly nameRef: React.RefObject<HTMLHeadingElement | null>;
  readonly hideNameDuringIntro: boolean;
  readonly onToggleTheme: () => void;
}

const HeaderSection: React.FC<HeaderSectionProps> = ({
  data,
  theme,
  nameRef,
  hideNameDuringIntro,
  onToggleTheme,
}) => {
  return (
    <header className="site-header">
      <div className="header-top">
        <div>
          <h1
            ref={nameRef}
            className="site-name"
            style={{ opacity: hideNameDuringIntro ? 0 : 1 }}
          >
            {data.name}
          </h1>
          <p className="site-role">{data.role}</p>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <nav className="header-links" aria-label="Primary links">
        {data.headerLinks.map((link, idx) => (
          <React.Fragment key={link.label}>
            {idx > 0 && (
              <span className="link-sep" aria-hidden="true">
                ·
              </span>
            )}
            <ExternalLink href={link.href}>{link.label}</ExternalLink>
          </React.Fragment>
        ))}
      </nav>

      <p className="intro-copy">
        {data.introLines.map((line, idx) => (
          <span key={idx} className="intro-line" data-reveal-intro="true">
            {line.before}
            {line.italic && <em>{line.italic}</em>}
            {line.middle}
            {line.secondItalic && <em>{line.secondItalic}</em>}
            {line.after}
          </span>
        ))}
      </p>
    </header>
  );
};

export default HeaderSection;
