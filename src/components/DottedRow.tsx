import React from 'react';

interface DottedRowProps {
  readonly label: string;
  readonly value: React.ReactNode;
  readonly valueClassName?: string;
}

const DottedRow: React.FC<DottedRowProps> = ({
  label,
  value,
  valueClassName = '',
}) => {
  const valueClasses = valueClassName
    ? `dotted-row-value ${valueClassName}`
    : 'dotted-row-value';

  return (
    <li className="dotted-row" data-reveal-row="true">
      <span className="dotted-row-label" data-reveal-label="true">
        {label}
      </span>
      <span className="dotted-leader" aria-hidden="true" data-reveal-dots="true" />
      <span className={valueClasses} data-reveal-value="true">
        {value}
      </span>
    </li>
  );
};

export default DottedRow;
