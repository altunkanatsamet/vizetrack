/**
 * VisaTrack design tokens.
 * Extracted from /stitch_visatrack_mobil_uygulama_tasar_m (Stitch design export):
 * DESIGN.md + the Tailwind config embedded in each screen's code.html.
 * Light palette values are pixel-accurate to the reference screens.
 * Dark palette extends the same Material-3-style token set (no dark screens
 * were provided as reference) following the seed hues (navy primary, gold secondary).
 */

export type ThemeMode = "light" | "dark";

export interface ColorScheme {
  // Core surfaces
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  onSurfaceVariant: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  surfaceVariant: string;
  outline: string;
  outlineVariant: string;

  // Inverse (used for toasts / snackbars / high-contrast chips)
  inverseSurface: string;
  inverseOnSurface: string;
  inversePrimary: string;

  // Brand
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;

  // Status
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  success: string;
  onSuccess: string;
  successContainer: string;
  onSuccessContainer: string;
  warning: string;
  onWarning: string;
  warningContainer: string;
  onWarningContainer: string;

  // Misc
  card: string;
  cardBorder: string;
  divider: string;
  shadow: string;
  overlay: string;
}

const lightColors: ColorScheme = {
  background: "#f9f9ff",
  onBackground: "#111c2c",
  surface: "#f9f9ff",
  onSurface: "#111c2c",
  onSurfaceVariant: "#43474e",
  surfaceDim: "#cfdaf1",
  surfaceBright: "#f9f9ff",
  surfaceContainerLowest: "#ffffff",
  surfaceContainerLow: "#f0f3ff",
  surfaceContainer: "#e7eeff",
  surfaceContainerHigh: "#dee8ff",
  surfaceContainerHighest: "#d8e3fa",
  surfaceVariant: "#d8e3fa",
  outline: "#74777f",
  outlineVariant: "#c4c6cf",

  inverseSurface: "#263142",
  inverseOnSurface: "#ebf1ff",
  inversePrimary: "#b0c8f0",

  primary: "#00152f",
  onPrimary: "#ffffff",
  primaryContainer: "#0f2a4a",
  onPrimaryContainer: "#7a92b7",
  secondary: "#775a19",
  onSecondary: "#ffffff",
  secondaryContainer: "#fed488",
  onSecondaryContainer: "#785a1a",
  tertiary: "#131617",
  onTertiary: "#ffffff",
  tertiaryContainer: "#272a2b",
  onTertiaryContainer: "#8f9192",

  error: "#ba1a1a",
  onError: "#ffffff",
  errorContainer: "#ffdad6",
  onErrorContainer: "#93000a",
  success: "#1a7d3a",
  onSuccess: "#ffffff",
  successContainer: "#d7f2e0",
  onSuccessContainer: "#0d4d23",
  warning: "#8a5a00",
  onWarning: "#ffffff",
  warningContainer: "#ffdea5",
  onWarningContainer: "#5d4201",

  card: "#ffffff",
  cardBorder: "#e2e8f0",
  divider: "#c4c6cf",
  shadow: "#00152f",
  overlay: "rgba(17, 28, 44, 0.5)",
};

const darkColors: ColorScheme = {
  background: "#0b1626",
  onBackground: "#e7ecf5",
  surface: "#0b1626",
  onSurface: "#e7ecf5",
  onSurfaceVariant: "#b7c3d9",
  surfaceDim: "#0b1626",
  surfaceBright: "#324459",
  surfaceContainerLowest: "#071121",
  surfaceContainerLow: "#101e30",
  surfaceContainer: "#16283c",
  surfaceContainerHigh: "#1d3247",
  surfaceContainerHighest: "#243b52",
  surfaceVariant: "#2e3f55",
  outline: "#5b6b82",
  outlineVariant: "#2e3f55",

  inverseSurface: "#d4e3ff",
  inverseOnSurface: "#111c2c",
  inversePrimary: "#485f82",

  primary: "#b0c8f0",
  onPrimary: "#001c3a",
  primaryContainer: "#1f3a5f",
  onPrimaryContainer: "#d4e3ff",
  secondary: "#e9c176",
  onSecondary: "#261900",
  secondaryContainer: "#5d4201",
  onSecondaryContainer: "#ffdea5",
  tertiary: "#c5c7c8",
  onTertiary: "#191c1d",
  tertiaryContainer: "#454748",
  onTertiaryContainer: "#e1e3e4",

  error: "#ffb4ab",
  onError: "#690005",
  errorContainer: "#93000a",
  onErrorContainer: "#ffdad6",
  success: "#7ddda0",
  onSuccess: "#0b3d1f",
  successContainer: "#1c5c34",
  onSuccessContainer: "#b8f0c9",
  warning: "#e9c176",
  onWarning: "#402d00",
  warningContainer: "#5d4201",
  onWarningContainer: "#ffdea5",

  card: "#16283c",
  cardBorder: "#2e3f55",
  divider: "#2e3f55",
  shadow: "#000000",
  overlay: "rgba(0, 0, 0, 0.6)",
};

export const colors: Record<ThemeMode, ColorScheme> = {
  light: lightColors,
  dark: darkColors,
};

export interface TypographyStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: "400" | "500" | "600" | "700";
  lineHeight: number;
  letterSpacing?: number;
}

export const fontFamily = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
} as const;

export const typography = {
  displayLg: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 40,
    letterSpacing: -0.64,
  },
  headlineMd: {
    fontFamily: fontFamily.semibold,
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 32,
    letterSpacing: -0.24,
  },
  headlineMdMobile: {
    fontFamily: fontFamily.semibold,
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 28,
  },
  headlineSm: {
    fontFamily: fontFamily.semibold,
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 28,
  },
  titleMd: {
    fontFamily: fontFamily.semibold,
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
  },
  bodyLg: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
  },
  bodyMd: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  bodySm: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 16,
  },
  labelLg: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
  labelMd: {
    fontFamily: fontFamily.semibold,
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 16,
  },
  labelSm: {
    fontFamily: fontFamily.semibold,
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 14,
    letterSpacing: 0.2,
  },
} as const satisfies Record<string, TypographyStyle>;

export type TypographyToken = keyof typeof typography;

/** 8px rhythm, plus the named tokens from the Stitch spec. */
export const spacing = {
  none: 0,
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  huge: 64,

  // Named tokens (DESIGN.md)
  elementGap: 8,
  stackGap: 16,
  containerMargin: 20,
  sectionPadding: 32,
} as const;

export const radius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const shadows = {
  none: {
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: "#00152f",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: "#00152f",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  lg: {
    shadowColor: "#00152f",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
} as const;

export interface Theme {
  mode: ThemeMode;
  colors: ColorScheme;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
}

export function getTheme(mode: ThemeMode): Theme {
  return {
    mode,
    colors: colors[mode],
    typography,
    spacing,
    radius,
    shadows,
  };
}

export const lightTheme = getTheme("light");
export const darkTheme = getTheme("dark");
