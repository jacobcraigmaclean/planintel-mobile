import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0F766E',
    primaryContainer: '#CCFBF1',
    secondary: '#14B8A6',
    secondaryContainer: '#99F6E4',
    tertiary: '#06B6D4',
    tertiaryContainer: '#CFFAFE',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#14B8A6',
    primaryContainer: '#0F766E',
    secondary: '#2DD4BF',
    secondaryContainer: '#0D9488',
    tertiary: '#22D3EE',
    tertiaryContainer: '#0891B2',
  },
};
