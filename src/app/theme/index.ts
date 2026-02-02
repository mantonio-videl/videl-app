import { MD3LightTheme } from 'react-native-paper';
import { palette } from './palette';
import { typography } from './typography';
import { componentOverrides } from './componentOverrides';

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    background: palette.background,
    primary: palette.primary,
    secondary: palette.secondary,
    surface: palette.card,
    error: palette.error,
    onSurface: palette.foreground,
    outline: palette.border
  },
  fonts: {
    ...MD3LightTheme.fonts,
    ...typography
  },
  components: componentOverrides
};
