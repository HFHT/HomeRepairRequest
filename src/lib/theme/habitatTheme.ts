import { createTheme, type MantineColorsTuple } from '@mantine/core';

// Habitat for Humanity brand colors
const habitatGreen: MantineColorsTuple = [
  '#f0f9e8',
  '#dcefcb',
  '#bce198',
  '#9ad362',
  '#7dc736',
  '#76bc21', // Habitat Green primary
  '#65a319',
  '#528713',
  '#436c0f',
  '#2f4d08'
];

const habitatBlue: MantineColorsTuple = [
  '#e6f0f7',
  '#cce0ef',
  '#99c1df',
  '#66a2cf',
  '#3383bf',
  '#00457c', // Habitat Blue primary
  '#003e70',
  '#003364',
  '#002948',
  '#001f3c'
];

const fontStack = '"Open Sans", system-ui, -apple-system, "Segoe UI", sans-serif';

export const habitatTheme = createTheme({
  primaryColor: 'habitatGreen',
  // Brand green (#76bc21) fails WCAG AA with white text, so filled
  // components use the darker shade 7 (#528713, ~5:1).
  primaryShade: 7,
  autoContrast: true,
  colors: { habitatGreen, habitatBlue },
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
