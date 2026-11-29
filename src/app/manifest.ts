import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import { negotiateLocale } from "@/i18n/config";
import { messages } from "@/i18n/messages";

/**
 * Web app manifest: lets a phone install the dashboard on its home screen
 * (Safari: Share → Add to Home Screen) and open it full screen, like an app.
 * Browsers fetch it without cookies, so the language comes from the device.
 * Served at /manifest.webmanifest, which the proxy lets through.
 */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const locale = negotiateLocale((await headers()).get("accept-language"));
  return {
    id: "/overview",
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: messages[locale].shell.description,
    lang: locale,
    start_url: "/overview",
    scope: "/",
    display: "standalone",
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    icons: [
      { src: "/brand/app-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/app-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
