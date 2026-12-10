import { connectDB, dbConfigured } from "./db";
import { Profile, SiteSettings } from "@/models";
import { plain } from "./utils";

// Defaults contain only facts from the brief. No dates, scores, degrees or statistics are invented:
// anything else must be added by Ritika in /admin.
export const DEFAULT_PROFILE = {
  name: "Ritika Rawal",
  headline: "Educator by Passion. Entrepreneur by Vision. Builder by Action.",
  tagline: "Empowering Minds Through English, Education and Innovation.",
  intro: "An English educator and entrepreneur passionate about empowering learners, building ideas and creating meaningful opportunities through education and innovation.",
  bio: "Ritika Rawal is an English educator and entrepreneur passionate about helping people communicate confidently, develop their abilities and create opportunities through education.\n\nAs a co-founder of NewaNext, she also participates in building and executing technology-driven business ideas.",
  photoUrl: "", cvUrl: "", email: "", phone: "", location: "Bhaktapur, Nepal",
  philosophy: "", vision: "",
  roles: ["English Educator", "English Teacher", "IELTS Mentor", "Entrepreneur", "Co-Founder of NewaNext"],
  socials: [] as { label: string; url: string }[],
  timeline: [
    { title: "English teacher at Proxima International Academy", period: "", body: "Teaching English to students at Proxima International Academy." },
    { title: "Co-founder of NewaNext", period: "", body: "Building and executing technology-driven initiatives with the NewaNext team." },
    { title: "English learning and IELTS mentorship", period: "", body: "Working towards an independent English learning and IELTS mentorship practice." },
  ],
};
export type ProfileData = typeof DEFAULT_PROFILE;

export const DEFAULT_SETTINGS = {
  siteName: "Ritika Rawal", contactEmail: "", contactPhone: "", whatsapp: "", location: "Bhaktapur, Nepal",
  seoTitle: "Ritika Rawal | English Educator, IELTS Mentor and Entrepreneur in Nepal",
  seoDescription: "Ritika Rawal is an English educator, IELTS mentor and co-founder of NewaNext, based in Bhaktapur, Nepal.",
  bookingWeekdays: [0, 1, 2, 3, 4, 5], bookingSlots: ["10:00", "11:00", "14:00", "15:00", "16:00"],
  // Indicative conversion tables (minimum correct answers out of 40 -> band). Editable in /admin/settings.
  bandListening: [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]].map(([min, band]) => ({ min, band })),
  bandReadingAcademic: [[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]].map(([min, band]) => ({ min, band })),
  bandReadingGeneral: [[40,9],[39,8.5],[37,8],[36,7.5],[34,7],[32,6.5],[30,6],[27,5.5],[23,5],[19,4.5],[15,4],[12,3.5],[9,3],[6,2.5]].map(([min, band]) => ({ min, band })),
};
export type SettingsData = typeof DEFAULT_SETTINGS;

const merge = <T extends object>(base: T, over: Record<string, any> | null): T => {
  if (!over) return base;
  const out: any = { ...base };
  for (const k of Object.keys(base)) {
    const v = over[k];
    const empty = v == null || v === "" || (Array.isArray(v) && v.length === 0);
    if (!empty) out[k] = v;
  }
  return out;
};

export async function getProfile(): Promise<ProfileData> {
  if (!dbConfigured()) return DEFAULT_PROFILE;
  try { await connectDB(); return merge(DEFAULT_PROFILE, plain(await Profile.findOne().lean())); } catch { return DEFAULT_PROFILE; }
}
export async function getSettings(): Promise<SettingsData> {
  if (!dbConfigured()) return DEFAULT_SETTINGS;
  try { await connectDB(); return merge(DEFAULT_SETTINGS, plain(await SiteSettings.findOne().lean())); } catch { return DEFAULT_SETTINGS; }
}
