// Meta (Facebook) Pixel helper.
// ID diisi lewat env NEXT_PUBLIC_META_PIXEL_ID.
// TODO: Set Meta Pixel BARU milik Naruto di env (jangan pakai pixel Demon Slayer lama).
// Fallback sengaja dikosongkan → MetaPixel.tsx otomatis return null kalau ID kosong.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

type FbqParams = Record<string, unknown>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Kirim standard/custom event ke Meta Pixel (aman dipanggil sebelum script load). */
export function trackEvent(event: string, params?: FbqParams): void {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}
