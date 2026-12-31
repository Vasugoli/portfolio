function formatTwoDigits(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return String(safe).padStart(2, '0');
}

export default formatTwoDigits;
