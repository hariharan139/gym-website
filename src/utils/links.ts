import { gymConfig } from "../config/types";

/**
 * Validates external URLs so only safe schemes are bound to href or iframe src.
 */
export function safeUrl(url: string | null | undefined, fallback = "#contact"): string {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith("#") || trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (["https:", "http:", "mailto:", "tel:"].includes(parsed.protocol)) {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL using the configured WhatsApp number.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = (gymConfig.contact.whatsappNumber || "").replace(/[^\d]/g, "");
  const message =
    customMessage ||
    `Hi! I'm interested in joining ${gymConfig.name}. Could you please share your membership details?`;
  if (!digits) return "#contact";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Applies gymConfig.theme values to root CSS variables so accent colors and surfaces
 * automatically update across every component when gymConfig.js is edited.
 */
export function applyGymTheme(): void {
  const root = document.documentElement;
  const { theme } = gymConfig;
  if (!theme) return;
  if (theme.primary) root.style.setProperty("--gym-primary", theme.primary);
  if (theme.primaryHover) root.style.setProperty("--gym-primary-hover", theme.primaryHover);
  if (theme.primaryInk) root.style.setProperty("--gym-primary-ink", theme.primaryInk);
  if (theme.background) root.style.setProperty("--gym-bg", theme.background);
  if (theme.surface) root.style.setProperty("--gym-surface", theme.surface);
  if (theme.surfaceElevated) root.style.setProperty("--gym-surface-elevated", theme.surfaceElevated);
  if (theme.text) root.style.setProperty("--gym-text", theme.text);
  if (theme.muted) root.style.setProperty("--gym-muted", theme.muted);
}
