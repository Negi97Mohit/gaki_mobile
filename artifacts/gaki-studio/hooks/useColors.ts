import { useColorScheme } from "react-native";
import colors from "@/constants/colors";

type DarkColors = typeof colors.dark;

/**
 * Returns the dark theme tokens for GAKI Studio.
 * The app always uses the dark palette regardless of system setting
 * since it is an immersive streaming interface.
 */
export function useColors(): DarkColors & { radius: number } {
  // Keep system scheme available but default to dark
  const scheme = useColorScheme();
  const palette = (scheme === "light" && !("dark" in colors))
    ? (colors.light as unknown as DarkColors)
    : (colors.dark ?? (colors.light as unknown as DarkColors));
  return { ...palette, radius: colors.radius };
}
