// Google Analytics 4 event helper (aman dipanggil sebelum gtag load).
type GtagParams = Record<string, unknown>;

export function trackGA(event: string, params?: GtagParams): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params || {});
  }
}
