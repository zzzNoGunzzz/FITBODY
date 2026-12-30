export const MEMBERSHIP_THEMES = {
  regular: {
    primary: '#1677E8', secondary: '#20C6D7', accent: '#64D6C5',
    background: '#F3F7FC', surface: '#FFFFFF', text: '#172B45',
    border: '#D8E3EF', card: '#FFFFFF',
    gradient: 'linear-gradient(120deg, #1677E8, #20C6D7)',
  },
  pro: {
    primary: '#7545D8', secondary: '#B15DFF', accent: '#D5A6FF',
    background: '#171329', surface: '#221C38', text: '#F7F2FF',
    border: '#403451', card: '#221C38',
    gradient: 'linear-gradient(120deg, #7545D8, #B15DFF)',
  },
  ultra: {
    primary: '#D6AD58', secondary: '#F2E5C3', accent: '#A77B32',
    background: '#121212', surface: '#1C1C1C', text: '#F7F1E5',
    border: '#40382B', card: '#1C1C1C',
    gradient: 'linear-gradient(120deg, #D6AD58, #F2E5C3)',
  },
};

// Presentation only. Unknown or absent membership uses the default palette.
export function getMembershipThemeId(membership) {
  const tier = typeof membership === 'string' ? membership : membership?.tier;
  const id = typeof tier === 'string' ? tier.toLowerCase() : '';
  return Object.hasOwn(MEMBERSHIP_THEMES, id) ? id : 'regular';
}

export function getMembershipTokens(id) {
  const theme = MEMBERSHIP_THEMES[id] || MEMBERSHIP_THEMES.regular;
  return Object.fromEntries(Object.entries(theme).map(([key, value]) => [`--theme-${key}`, value]));
}
