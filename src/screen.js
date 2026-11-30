// Screen hub helpers.
// A story belongs in Screen if it is filed in the screen category or carries a screen tag.
// Daily Roundups stay out even if they mention a movie or show in passing.
export const isScreen = (p) =>
  !(p.slug ?? '').startsWith('daily-roundup') &&
  (p.data.category === 'screen' || p.data.tags.some((t) => t.toLowerCase() === 'screen'));
