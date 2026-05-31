// ============================================
// THEME TOKENS - Champagne & Ivory Edition
// ============================================

export const theme = {
  colors: {
    bg: "#fdfbf7",
    surface: "#ffffff",
    surface2: "#faf7f0",
    surface3: "#f5efe3",
    border: "#e8dfd1",
    borderLight: "#f0e9df",
    borderGold: "#e8c86a",
    gold: "#d4af37",
    goldLight: "#e8c86a",
    goldMuted: "#b8962e",
    goldSoft: "#f5e8c8",
    goldPale: "#faf3e0",
    rose: "#e8b4b8",
    roseDark: "#c98a8f",
    roseLight: "#f5d4d6",
    burgundy: "#722f37",
    burgundyLight: "#8b3a45",
    ivory: "#2c2418",
    ivoryMuted: "#5c4a30",
    text: "#2c2418",
    textMuted: "#8b7355",
    textFaint: "#c4b5a0",
    success: "#2d6a4f",
    error: "#b23c1c",
    warning: "#e67e22",
  },
  fonts: {
    display: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
    body: "'Cormorant', 'Garamond', Georgia, serif",
    accent: "'Montserrat', 'Helvetica Neue', sans-serif",
  },
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "24px",
    6: "32px",
    7: "48px",
    8: "64px",
    9: "96px",
    10: "128px",
  },
  shadows: {
    sm: "0 1px 2px rgba(0,0,0,0.02)",
    md: "0 2px 8px rgba(0,0,0,0.04)",
    lg: "0 4px 16px rgba(0,0,0,0.06)",
    xl: "0 8px 32px rgba(0,0,0,0.08)",
    gold: "0 0 20px rgba(212, 175, 55, 0.08)",
  },
  radius: {
    sm: "4px",
    md: "8px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },
  transitions: {
    fast: "150ms ease",
    base: "250ms ease",
    slow: "400ms ease",
    bounce: "300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
} as const;

export type Theme = typeof theme;