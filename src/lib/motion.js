// Shared scroll-reveal contract for every section (Projects keeps its own
// carousel intro and only uses Reveal for its header).
export const REVEAL_EASE = [0.22, 1, 0.36, 1]
export const REVEAL_DURATION = 0.55
export const REVEAL_Y = 22
export const REVEAL_AMOUNT = 0.15
export const REVEAL_STAGGER = 0.06
export const REVEAL_MAX_DELAY = 0.24
export const REVEAL_VIEWPORT = { once: true, amount: REVEAL_AMOUNT }

export const staggerDelay = (index = 0) =>
  Math.min(Math.max(index, 0) * REVEAL_STAGGER, REVEAL_MAX_DELAY)
