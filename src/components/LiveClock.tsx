import React, { useEffect, useState } from 'react';
import formatKolkataTime from '../utils/formatTime';

const LiveClock: React.FC = () => {
  const [timeText, setTimeText] = useState<string>(() => formatKolkataTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeText(formatKolkataTime());
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <time
      aria-live="off"
      aria-atomic="false"
      aria-label="Current local time in India"
    >
      {timeText}
    </time>
  );
};

export default LiveClock;
