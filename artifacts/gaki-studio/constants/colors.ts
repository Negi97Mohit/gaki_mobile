/**
 * GAKI Studio brand tokens — synced from web platform's dark theme CSS variables.
 *
 * Dark theme (default / only mode): obsidian + ultraviolet inspired palette.
 * Background: hsl(0 0% 4%) → #0a0a0a (near black)
 * Foreground: hsl(0 0% 94%) → #f0f0f0
 * Primary (gold): hsl(48 96% 53%) → #f5c518
 * Accent (violet): hsl(263 83% 71%) → #9d6feb
 * Border: hsl(0 0% 24%) → #3d3d3d
 */

const colors = {
  light: {
    text: "#0a0a0a",
    tint: "#f5c518",
    background: "#ffffff",
    foreground: "#0a0a0a",
    card: "#f4f4f4",
    cardForeground: "#0a0a0a",
    primary: "#f5c518",
    primaryForeground: "#000000",
    secondary: "#efefef",
    secondaryForeground: "#1a1a1a",
    muted: "#e8e8e8",
    mutedForeground: "#737373",
    accent: "#7c3aed",
    accentForeground: "#ffffff",
    destructive: "#ef4444",
    destructiveForeground: "#ffffff",
    border: "#d4d4d4",
    input: "#d4d4d4",
  },

  dark: {
    text: "#f0f0f0",
    tint: "#f5c518",

    // Core surfaces — darkest obsidian
    background: "#0a0a0a",
    foreground: "#f0f0f0",

    // Slightly lifted card surface
    card: "#141414",
    cardForeground: "#f0f0f0",

    // Primary — gold accent (hsl 48 96% 53%)
    primary: "#f5c518",
    primaryForeground: "#000000",

    // Secondary
    secondary: "#1f1f1f",
    secondaryForeground: "#e0e0e0",

    // Muted
    muted: "#1c1c1c",
    mutedForeground: "#b3b3b3",

    // Violet accent for secondary highlights
    accent: "#9d6feb",
    accentForeground: "#000000",

    // Live / urgent orange for "Take Over" mode
    live: "#f97316",
    liveForeground: "#ffffff",

    // Destructive
    destructive: "#7f1d1d",
    destructiveForeground: "#ffffff",

    // Borders
    border: "#3d3d3d",
    input: "#2a2a2a",

    // Grid / viewfinder lines
    viewfinderLine: "rgba(255,255,255,0.12)",
    viewfinderBracket: "rgba(245,197,24,0.7)",
  },

  radius: 8,
};

export default colors;
