const INTRO_SESSION_KEY = 'portfolio-intro-seen';

function hasSeenIntro(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
  } catch {
    // Ignore storage access errors.
  }
}

const introSession = {
  hasSeenIntro,
  markIntroSeen,
};

export default introSession;
