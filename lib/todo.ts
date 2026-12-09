/**
 * Placeholder handling.
 * In `npm run dev`, TODO placeholders are shown (with a dashed "draft" style) so you can see where they go.
 * In production builds they are hidden or swapped for a friendly fallback, so an unfinished entry never
 * shows "TODO" on the live site.
 */
export const SHOW_DRAFTS = process.env.NODE_ENV === "development";

export const isTodo = (value?: string) => !value || value.trim().toUpperCase().startsWith("TODO");

/** Returns the value, or `fallback` if it is still a TODO placeholder (outside dev). */
export const orFallback = (value: string, fallback: string) => (isTodo(value) && !SHOW_DRAFTS ? fallback : value);
