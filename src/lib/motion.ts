export const INTRO_STORAGE_KEY = 'jamr.intro.seen'

/** True when the entrance has already played in this browser session. */
export function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1'
  } catch {
    // Storage can be blocked — in that case never block the site with the intro.
    return true
  }
}

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // Ignore storage failures.
  }
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
