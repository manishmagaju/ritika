import clsx, { type ClassValue } from "clsx";
import sanitizeHtml from "sanitize-html";
export const cn = (...i: ClassValue[]) => clsx(i);
export const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
export const clean = (s: string) => sanitizeHtml(s, { allowedTags: [], allowedAttributes: {} }).trim();
export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "https://ritikarawal.com.np";
export const fmtDate = (d?: Date | string | null) => d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
export const plain = <T,>(o: T): T => JSON.parse(JSON.stringify(o));
