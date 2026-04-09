import { useColorScheme } from "react-native";
import { Colors } from "@/Styles/Theme";

/**
 * Returns resolved theme colors for use in native props (icon color, tabBarStyle, etc.)
 * where CSS variables like var(--color-on-surface) cannot be used.
 *
 * For className-based styling, continue using Tailwind classes directly.
 */
export function useThemeColors() {
  const scheme = useColorScheme() ?? "light";
  const theme = Colors[scheme];

  return {
    onSurface: theme.onSurface,
    onSurfaceVariant: theme.onSurfaceVariant,
    outline: theme.outline,
    outlineVariant: theme.outlineVariant,
    background: theme.background,
    surfaceContainer: theme.surfaceContainer,
    surfaceContainerHigh: theme.surfaceContainerHigh,
    primary: Colors.primary,
    error: theme.error,
    success: Colors.success,
    onPrimary: Colors.onPrimary,
    overlay: theme.overlay,
    glass: theme.glass,
    glassBorder: theme.glassBorder,
  };
}
