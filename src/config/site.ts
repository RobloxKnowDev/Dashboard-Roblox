/**
 * App identity: the studio's name. Change it here — nowhere else. The logo
 * lives in public/brand (component: components/layout/logo.tsx) and the tab
 * icons in src/app/icon.png and apple-icon.png; the home-screen app icons
 * (src/app/manifest.ts) in public/brand/app-icon-*.png.
 * Interface texts live in src/i18n/messages (English and French).
 */
export const siteConfig = {
  name: "Nexya Studio",
  shortName: "Nexya",
  currency: "USD",
  /** Browser bar and installed-app splash screen: the canvas colour. */
  themeColor: "#0c0c0e",
} as const;
