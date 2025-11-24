import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

// Theme colors
export const lightColors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  danger: '#FF3B30',
  info: '#5AC8FA',
  light: '#F8F9FA',
  dark: '#343A40',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#6C757D',
  border: '#E9ECEF',
  placeholder: '#ADB5BD',
  disabled: '#6C757D',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkColors = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#30D158',
  warning: '#FF9F0A',
  danger: '#FF453A',
  info: '#64D2FF',
  light: '#1C1C1E',
  dark: '#F2F2F7',
  background: '#000000',
  surface: '#1C1C1E',
  card: '#2C2C2E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#38383A',
  placeholder: '#8E8E93',
  disabled: '#8E8E93',
  shadow: 'rgba(255, 255, 255, 0.1)',
};

// Responsive dimensions
export const wp = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((width * percentage) / 100);
};

export const hp = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((height * percentage) / 100);
};

// Typography
export const typography = {
  h1: {
    fontSize: wp(8),
    fontWeight: 'bold' as const,
    lineHeight: wp(10),
  },
  h2: {
    fontSize: wp(7),
    fontWeight: 'bold' as const,
    lineHeight: wp(9),
  },
  h3: {
    fontSize: wp(6),
    fontWeight: '600' as const,
    lineHeight: wp(8),
  },
  h4: {
    fontSize: wp(5),
    fontWeight: '600' as const,
    lineHeight: wp(7),
  },
  body1: {
    fontSize: wp(4),
    fontWeight: '400' as const,
    lineHeight: wp(6),
  },
  body2: {
    fontSize: wp(3.5),
    fontWeight: '400' as const,
    lineHeight: wp(5.5),
  },
  caption: {
    fontSize: wp(3),
    fontWeight: '400' as const,
    lineHeight: wp(4.5),
  },
  button: {
    fontSize: wp(4),
    fontWeight: '600' as const,
    lineHeight: wp(6),
  },
};

// Spacing
export const spacing = {
  xs: wp(1),
  sm: wp(2),
  md: wp(4),
  lg: wp(6),
  xl: wp(8),
  xxl: wp(12),
};

// Border radius
export const borderRadius = {
  small: wp(2),
  medium: wp(3),
  large: wp(4),
  xlarge: wp(6),
  round: wp(50),
};

// Shadows
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
};

export type ThemeColors = typeof lightColors;
export type ThemeType = 'light' | 'dark';
