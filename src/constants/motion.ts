/** Strong curves from the Emil Kowalski skill, used for CSS and GSAP alike. */
export const EASE = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
} as const

/** GSAP equivalents. */
export const GSAP_EASE = {
  out: 'expo.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
} as const

export const INTRO_STORAGE_KEY = 'bai-concept:intro-seen'
export const TIER_STORAGE_KEY = 'bai-concept:tier'
