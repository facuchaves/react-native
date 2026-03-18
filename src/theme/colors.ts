const palette = {
  blue: '#4A90E2',
  red: '#E74C3C',
  white: '#FFFFFF',
  black: '#1A1A2E',
  lightBg: '#F0F2F5',
  lightCard: '#FFFFFF',
  lightSubtle: '#F0F2F5',
  darkBg: '#0F0F1A',
  darkCard: '#1E1E2E',
  darkSubtle: '#2A2A3E',
  gray: '#DDD',
  darkGray: '#666',
  underlay: '#EEE',
  darkUnderlay: '#2A2A3E',
};

export type ThemeColors = {
  primary: string;
  danger: string;
  background: string;
  card: string;
  rowBack: string;
  underlay: string;
  subtle: string;
  shadow: string;
  text: {
    primary: string;
    secondary: string;
    white: string;
  };
};

export const lightColors: ThemeColors = {
  primary: palette.blue,
  danger: palette.red,
  background: palette.lightBg,
  card: palette.lightCard,
  rowBack: palette.gray,
  underlay: palette.underlay,
  subtle: palette.lightSubtle,
  shadow: '#000',
  text: {
    primary: palette.black,
    secondary: palette.darkGray,
    white: palette.white,
  },
};

export const darkColors: ThemeColors = {
  primary: palette.blue,
  danger: palette.red,
  background: palette.darkBg,
  card: palette.darkCard,
  rowBack: palette.darkSubtle,
  underlay: palette.darkUnderlay,
  subtle: palette.darkSubtle,
  shadow: '#000',
  text: {
    primary: palette.white,
    secondary: palette.gray,
    white: palette.white,
  },
};
