// Updates CSS custom properties on the card so the spotlight follows the pointer
// without triggering React re-renders. Touch pointers are ignored.
export function handleSpotlight(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
  el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
}
