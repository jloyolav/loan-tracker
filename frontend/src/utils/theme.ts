// ─── Brand palette ───────────────────────────────────────────────────────────
// Change BRAND to switch the entire primary color (e.g. "blue", "violet", "indigo").
// Semantic tokens in provider.tsx use BRAND via template literals and update automatically.
// CSS gradient strings and box-shadow rgba values contain brand hex values and must be
// updated manually when BRAND changes.
export const BRAND = "purple" as const

export const brand = {
  palette: BRAND,

  // Static Chakra color tokens (no dark variant — same in both modes)
  muted: `${BRAND}.500`,       // spinner, dot indicator
  focusBorder: `${BRAND}.400`, // input focus ring border

  // Colors used on top of the gradient header card (fixed, not theme-dependent)
  onGradientText: "white",
  onGradientSubtleText: "rgba(255,255,255,0.75)",
  onGradientAvatarBg: "rgba(255,255,255,0.2)",
  onGradientAvatarBorder: "rgba(255,255,255,0.3)",
  onGradientBalanceOwes: "#FCA5A5",    // debtor owes you (positive balance) — warning red
  onGradientBalanceYouOwe: "#6EE7B7", // you owe them (negative balance) — reassuring green
  onGradientBalanceNeutral: "rgba(255,255,255,0.85)",

  // CSS gradients — hex values are brand purple; update manually when BRAND changes
  logoGradient: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
  avatarGradientLight: "linear-gradient(135deg, #EDE9FE, #DDD6FE)",
  avatarGradientDark: "linear-gradient(135deg, #2D1B69, #3B1FA8)",
  headerGradient: "linear-gradient(135deg, #7C3AED 0%, #4338CA 100%)",

  // Box shadows — rgba values are brand purple; update manually when BRAND changes
  logoShadow: "0 2px 8px rgba(124, 58, 237, 0.35)",
  appBarShadow: "0 1px 3px 0 rgba(107, 78, 255, 0.06)",
  cardShadow: "0 1px 4px rgba(107, 78, 255, 0.05)",
  cardHoverShadow: "0 4px 16px rgba(107, 78, 255, 0.12)",
  cardHoverShadowDark: "0 4px 16px rgba(107, 78, 255, 0.2)",
  headerShadow: "0 8px 32px rgba(124, 58, 237, 0.25)",
  focusRing: "0 0 0 3px rgba(124, 58, 237, 0.12)",
  focusRingTight: "0 0 0 2px rgba(124, 58, 237, 0.12)",
} as const

// ─── Semantic colors ───────────────────────────────────────────────────────────
// Fixed regardless of BRAND — transaction types, balance sign, error states.
export const transactionColors = {
  loan: {
    palette: "red",
    text: "red.500",
    gradient: "linear-gradient(to right, #ff4668, #d42bf2)",
  },
  payment: {
    palette: "teal",
    text: "teal.600",
    gradient: "linear-gradient(to right, #94dd18, #009460)",
  },
} as const

export const balanceColors = {
  positive: "teal.600",
  negative: "red.500",
} as const

export const errorColors = {
  text: "red.500",
  subtleBg: "red.50",
} as const
