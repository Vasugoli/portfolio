import React from 'react';

interface ExternalLinkProps {
  readonly href: string;
  readonly children: React.ReactNode;
  readonly download?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
}

const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  children,
  download = false,
  className = '',
  ariaLabel,
}) => {
  const combined = className ? `ext-link ${className}` : 'ext-link';

  return (
    <a
      href={href}
      target={download ? undefined : '_blank'}
      rel={download ? undefined : 'noopener noreferrer'}
      download={download || undefined}
      aria-label={ariaLabel}
      className={combined}
    >
      <span>{children}</span>
      {!download && (
        <span className="ext-arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </a>
  );
};

export default ExternalLink;
