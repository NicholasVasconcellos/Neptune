// Color palette — M3 Ocean Theme

export const Colors = {
  // Global / Shared Colors
  primary: "#2ddbde",
  primaryContainer: "#007577",
  onPrimary: "#003738",
  success: "#00c853",
  error: "#ffb4ab",

  // Dark Theme Mode
  dark: {
    background: "#0a141c",
    onBackground: "#d9e4ef",
    surface: "#0a141c",
    surfaceContainer: "#172129",
    surfaceContainerHigh: "#212b34",
    surfaceContainerHighest: "#2c363f",
    onSurface: "#d9e4ef",
    onSurfaceVariant: "#bec8ce",
    outline: "#899297",
    outlineVariant: "#3f484d",
    error: "#ffb4ab",
    errorContainer: "#93000a",
    overlay: "rgba(0,0,0,0.6)",
    glass: "rgba(44,54,63,0.4)",
    glassBorder: "rgba(45,219,222,0.15)",
  },

  // Light Theme Mode
  light: {
    background: "#f0f4f8",
    onBackground: "#1a2b3c",
    surface: "#ffffff",
    surfaceContainer: "#f5f5f5",
    surfaceContainerHigh: "#eeeeee",
    surfaceContainerHighest: "#e0e0e0",
    onSurface: "#1a2b3c",
    onSurfaceVariant: "rgba(26,43,60,0.7)",
    outline: "rgba(26,43,60,0.3)",
    outlineVariant: "rgba(0,0,0,0.1)",
    error: "#ff5252",
    errorContainer: "rgba(255,82,82,0.1)",
    overlay: "rgba(0,0,0,0.5)",
    glass: "rgba(255,255,255,0.6)",
    glassBorder: "rgba(79,195,247,0.15)",
  },
};

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

// Typography
export const typography = {
  // Font sizes
  sizes: {
    xs: 12,
    sm: 13,
    md: 14,
    l: 16,
    xl: 18,
    xxl: 24,
    giant: 48,
    veryGiant: 64,
  },

  // Font weights
  weights: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },

  // Font families
  families: {
    headline: "SpaceGrotesk_700Bold",
    body: "Manrope_400Regular",
    bodyMedium: "Manrope_500Medium",
    bodySemiBold: "Manrope_600SemiBold",
    bodyBold: "Manrope_700Bold",
  },
};

// Border radii
export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 28,
  "3xl": 32,
};

// Shadows
export const shadows = {
  suggestion: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 20,
  },
};
