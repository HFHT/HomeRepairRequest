import { createTheme, type MantineColorsTuple } from '@mantine/core';

// Habitat for Humanity brand colors
const habitatGreen: MantineColorsTuple = [
  '#ebf6ed',
  '#d8ecda',
  '#b0d9b5',
  '#89c691',
  '#61b36c',
  '#3aa047', // Habitat Green primary
  '#349040',
  '#2e8039',
  '#297032',
  '#23602b'
];

const habitatBlue: MantineColorsTuple = [
  '#e6eaf0',
  '#ccd5e2',
  '#99acc4',
  '#6682a7',
  '#335989',
  '#002f6c', // Habitat Blue primary
  '#002a61',
  '#002656',
  '#00214c',
  '#001c41'
];

const habitatBrightBlue: MantineColorsTuple = [
  '#e6f5fa',
  '#ccebf5',
  '#99d6eb',
  '#66c2e0',
  '#33add6',
  '#0099cc', // Habitat Bright Blue primary
  '#008ab8',
  '#007aa3',
  '#006b8f',
  '#005c7a'
];

const habitatBrightGreen: MantineColorsTuple = [
  '#f9fbe6',
  '#f3f7cc',
  '#e7ef99',
  '#dce666',
  '#d0de33',
  '#c4d600', // Habitat Bright Green primary
  '#b0c100',
  '#9dab00',
  '#899600',
  '#768000'
];

const habitatCoolGray: MantineColorsTuple = [
  '#eeeeef',
  '#dddede',
  '#babbbd',
  '#989a9c',
  '#75787b',
  '#53565a', // Habitat Cool Gray primary
  '#4b4d51',
  '#424548',
  '#3a3c3f',
  '#323436'
];

const fontStack = '"Open Sans", system-ui, -apple-system, "Segoe UI", sans-serif';

export const habitatTheme = createTheme({
  primaryColor: 'habitatGreen',
  // Brand green (#3aa047) fails WCAG AA with white text, so filled
  // components use the darker shade 7 (#297032, ~6:1).
  primaryShade: 7,
  autoContrast: true,
  colors: { habitatGreen, habitatBlue, habitatBrightBlue, habitatBrightGreen, habitatCoolGray },
  white: '#ffffff',
  black: '#1f2933',
  fontFamily: fontStack,
  headings: {
    fontFamily: fontStack,
    fontWeight: '700',
    sizes: {
      h1: { fontSize: 'clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)', lineHeight: '1.2' },
      h2: { fontSize: 'clamp(1.35rem, 1.1rem + 1vw, 1.75rem)', lineHeight: '1.25' },
      h3: { fontSize: 'clamp(1.15rem, 1rem + 0.7vw, 1.5rem)', lineHeight: '1.3' },
      h4: { fontSize: 'clamp(1rem, 0.95rem + 0.4vw, 1.25rem)', lineHeight: '1.35' }
    }
  },
  defaultRadius: 'md',
  components: {
    Title: { defaultProps: { c: 'habitatBlue.5' } },
    Anchor: { defaultProps: { c: 'habitatBlue.5' } },
    Button: { defaultProps: { radius: 'md', size: 'md', fw: 600 } },
    TextInput: { defaultProps: { size: 'md' } },
    NumberInput: { defaultProps: { size: 'md' } },
    Textarea: { defaultProps: { size: 'md' } },
    Select: { defaultProps: { size: 'md' } },
    Radio: { defaultProps: { size: 'md' } },
    Checkbox: { defaultProps: { size: 'md' } },
    Paper: { defaultProps: { radius: 'md', withBorder: true } },
    Card: { defaultProps: { shadow: 'sm', radius: 'md', withBorder: true } }
  }
});
