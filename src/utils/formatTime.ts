const IST_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function formatKolkataTime(date: Date = new Date()): string {
  const parts = IST_FORMATTER.format(date);
  return `${parts} IST`;
}

export default formatKolkataTime;
