import {defineTheme} from '@astryxdesign/core/theme';

// Base: the "Theater/Cinema" palette from ui-ux-pro-max (dramatic dark plus spotlight gold,
// #CA8A04). Its indigo is swapped for curtain velvet, and the gold is lifted for contrast on red.
export const oldHollywood = defineTheme({
  name: 'old-hollywood',
  tokens: {
    '--color-accent': '#e3ab35',
    '--color-on-accent': '#2a060d',
    '--color-background-body': '#3d0812',
    '--color-background-surface': '#2a060d',
    '--color-background-card': '#2a060d',
    '--color-background-muted': '#571020',
    '--color-text-primary': '#fbefd0',
    '--color-text-secondary': '#e2c6ae',
    '--color-text-accent': '#f0bd4f',
    '--color-border': '#7c2a37',
    '--color-border-emphasized': '#b98a5a',
    '--radius-container': '4px',
    '--radius-element': '3px',
    '--radius-inner': '2px',
  },
});
