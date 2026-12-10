import { rem, type CSSVariablesResolver, type MantineThemeOverride } from '@mantine/core';

const customTheme = {
  game: {
    blue: "#2446A1",
    red: "#A14624",
    yellow: "#EAB000",
    gold: "#9C8B65",
    silver: "#747A78",
    crystal: "#6B4777",
    sapphire: "#104070",
    emerald: "#457865",
    ruby: "#781810",
    za: "#32796B",
  },
  type: {
    normal: '#9FA19F',
    fighting: '#FF8000',
    fly: '#81B9EF',
    poison: '#9141CB',
    ground: '#915121',
    rock: '#AFA981',
    bug: '#91A119',
    ghost: '#704170',
    steel: '#60A1B8',
    fire: '#E62829',
    water: '#2980EF',
    grass: '#3FA129',
    electric: '#FAC000',
    psychic: '#EF4179',
    ice: '#3FD8FF',
    dragon: '#5060E1',
    dark: '#50413F',
    fairy: '#EF70EF',
    stellar: '#F6A516',
    unknown: '#64A894',
  },
  stats: {
    hp: '#4caf70',
    atk: '#f08030',
    def: '#f0c030',
    spa: '#6890f0',
    spd: '#78c850',
    spe: '#f85888',
  },
  contest: {
    cool: '#EA7254',
    beauty: '#63B9D6',
    cute: '#E681B3',
    smart: '#5DC27B',
    tough: '#DEC02C',
  },
  misc: {
    genderMale: '#00C6AD',
    genderFemale: '#FF4273',
    markBlue: '#7077E4',
    markPink: '#F681DD',
  },
};

type CustomTheme = typeof customTheme;

declare module '@mantine/core' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface MantineThemeOther extends CustomTheme {
  }
}

export const baseTheme = {
  fontFamily: "'Nunito Sans Variable', 'Nunito Sans', system-ui, 'Segoe UI', sans-serif",
  headings: { fontFamily: "Marcellus, Georgia, serif", fontWeight: '400' },
  primaryShade: { light: 6, dark: 6 },
  primaryColor: 'primary',
  white: '#fbf9fd', // --mantine-color-white, card/body bg (light)
  black: '#211a3a', // --mantine-color-text, text color (light)
  // autoContrast: true,
  colors: {
    white: [
      '#fbf9fd',
      '#f8f5fc',
      '#f3eefa',
      '#fbf9fd',
      '#ffffff',
      '#eee7f7',
      '#e6dcf2',
      '#d9cfe8',
      '#6a45a0',
      '#100e26',
    ],
    gray: [
      '#eeeaf5',
      '#e4dfee',
      '#dad3e6',
      '#cbc3da',
      '#b8afca',
      '#9189a8',
      '#6d6588',
      '#5d5675',
      '#2f2a49',
      '#100e26',
    ],
    primary: [
      '#f4effa',
      '#e6dcf2',
      '#d3c2ea',
      '#b79ad9',
      '#9f7cc9',
      '#8760b5',
      '#6a45a0',
      '#573787',
      '#3d2466',
      '#141129',
    ],
    dark: [
      '#f5f1fb',
      '#d9d0ea',
      '#bfb6d6',
      '#8a80ab',
      '#57508a',
      '#3b3466',
      '#282349',
      '#1e1a3b',
      '#191634',
      '#141129',
    ],
    red: [
      "#ffeeea",
      "#f9ddd9",
      "#e9bab3",
      "#da958a",
      "#cd7668",
      "#c96b5c",
      "#c35746",
      "#ac4737",
      "#9a3e2f",
      "#883226"
    ],
    blue: [
      "#eaf5ff",
      "#dae7f6",
      "#b8cbe3",
      "#92aed1",
      "#7395c2",
      "#5c84b8",
      "#527eb6",
      "#426ca1",
      "#376091",
      "#275382"
    ],
  },
  fontSizes: {
    xs: rem(12),
    sm: rem(14),
    md: rem(16),
    lg: rem(20),
    xl: rem(24),
  },
  shadows: {
    xs: `0 ${rem(1)} ${rem(2)} rgba(5, 3, 20, 0.16)`,
    sm: `0 ${rem(2)} ${rem(8)} rgba(5, 3, 20, 0.18)`,
    md: `0 ${rem(6)} ${rem(18)} rgba(5, 3, 20, 0.24)`,
    lg: `0 ${rem(10)} ${rem(30)} rgba(5, 3, 20, 0.3)`,
    xl: `0 ${rem(16)} ${rem(48)} rgba(5, 3, 20, 0.36)`,
  },
  spacing: {
    xs: rem(2),
    sm: rem(4),
    md: rem(10),
    lg: rem(16),
    xl: rem(32)
  },
  radius: {
    xs: rem(4),
    sm: rem(8),
    md: rem(12),
    lg: rem(16),
    xl: rem(24),
  },
  breakpoints: {
    xs: '36rem', // rem(576),
    sm: '48rem', // rem(768),
    md: '64rem', // rem(1024),
    lg: '80rem', // rem(1280),
    xl: '93rem', // rem(1488),
  },
  other: customTheme,
} satisfies MantineThemeOverride;

export const cssVariablesResolver: CSSVariablesResolver = (theme) => ({
  variables: {
    // moonlight palette; header and footer stay night in both color schemes
    '--iris-night': '#100e26',
    '--iris-gold': '#c7a252',
    '--iris-lilac': '#b79ad9',
    '--iris-pink': '#e3a9c4',
    '--iris-chrome-bg': 'linear-gradient(115deg, #100e26, #1d2150 70%, #3d2466)',
    '--iris-blur': 'none',
    '--iris-radius-panel': '24px',
    '--iris-radius-slot': '14px',
  },
  light: {
    '--iris-accent': '#6a45a0',
    '--iris-primary-fill': '#6a45a0',
    '--iris-on-primary': '#ffffff',
    '--iris-aurora': 'radial-gradient(70% 70% at 10% 0%, #e6dcf2, transparent 70%)',
    '--iris-glass-border': '#d9cfe8',
    '--iris-slot-bg': 'rgba(255, 255, 255, 0.7)',
    '--iris-glass-bg': '#ffffff',
    '--iris-glow': 'rgba(106, 69, 160, 0.25)',
    '--button-hover': 'var(--mantine-color-gray-0)',
    '--mantine-color-disabled': 'var(--mantine-color-white-5)',
  },
  dark: {
    '--iris-accent': '#b79ad9',
    '--iris-primary-fill': '#b79ad9',
    '--iris-on-primary': '#100e26',
    '--iris-aurora': 'radial-gradient(70% 70% at 10% 0%, #231e4a, transparent 70%), radial-gradient(60% 70% at 100% 100%, #2b1d48, transparent 70%)',
    '--iris-glass-border': '#3b3466',
    '--iris-slot-bg': 'rgba(183, 154, 217, 0.1)',
    '--iris-glass-bg': '#1e1a3b',
    '--iris-glow': 'rgba(183, 154, 217, 0.3)',
    '--mantine-color-disabled-color': 'var(--mantine-color-dark-1)',
  },
});
