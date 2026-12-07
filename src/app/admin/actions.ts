"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { requireRole, ADMINS, STAFF } from "@/lib/auth";
import { Profile, BlogPost, Project, Enquiry, Appointment, SiteSettings, AuditLog, LessonPlan } from "@/models";
import { clean, slugify, readingMinutes } from "@/lib/utils";

const str = (f: FormData, k: string, max = 5000) => clean(String(f.get(k) ?? "")).slice(0, max);
const raw = (f: FormData, k: string, max = 50000) => String(f.get(k) ?? "").slice(0, max); // body text: stored raw, rendered escaped by React
const lines = (f: FormData, k: string) => raw(f, k).split("\n").map((l) => l.trim()).filter(Boolean);
const cols = (l: string) => l.split("|").map((c) => clean(c));
const audit = (actor: string, action: string, entity: string, entityId?: string) => AuditLog.create({ actor, action, entity, entityId });
const safeUrl = (u: string) => (u === "" || /^https?:\/\//i.test(u) ? u : "");

export async function saveProfile(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB();
  const data = {
    name: str(f, "name", 120), headline: str(f, "headline", 200), tagline: str(f, "tagline", 200), intro: str(f, "intro", 600), bio: str(f, "bio", 6000),
    philosophy: str(f, "philosophy", 4000), vision: str(f, "vision", 4000), photoUrl: safeUrl(str(f, "photoUrl", 500)), cvUrl: safeUrl(str(f, "cvUrl", 500)),
    email: str(f, "email", 200), phone: str(f, "phone", 40), location: str(f, "location", 120),
    roles: lines(f, "roles").map((r) => clean(r)),
    socials: lines(f, "socials").map(cols).map(([label, url]) => ({ label, url: safeUrl(url || "") })).filter((x) => x.label && x.url),
    timeline: lines(f, "timeline").map(cols).map(([title, period, body]) => ({ title, period: period || "", body: body || "" })).filter((x) => x.title),
  };
  await Profile.findOneAndUpdate({}, data, { upsert: true });
  await audit(s.uid, "update", "Profile"); revalidatePath("/", "layout"); redirect("/admin/profile?saved=1");
}

export async function savePost(f: FormData) {
  const s = await requireRole(STAFF); await connectDB();
  const id = str(f, "id", 40); const title = str(f, "title", 200); const body = raw(f, "body");
  if (!title || !body.trim()) redirect(`/admin/blog/${id || "new"}?error=1`);
  const status = f.get("status") === "published" ? "published" : "draft";
  const data: any = { title, excerpt: str(f, "excerpt", 400), body, category: str(f, "category", 80), tags: str(f, "tags", 300).split(",").map((t) => t.trim()).filter(Boolean),
    featuredImage: safeUrl(str(f, "featuredImage", 500)), featured: f.get("featured") === "on", status, readingMinutes: readingMinutes(body),
    seoTitle: str(f, "seoTitle", 120), seoDescription: str(f, "seoDescription", 300) };
  if (id && id !== "new") {
    const cur = await BlogPost.findById(id); if (!cur) redirect("/admin/blog");
    if (status === "published" && !cur.publishedAt) data.publishedAt = new Date();
    await BlogPost.findByIdAndUpdate(id, data);
  } else {
    let slug = slugify(title) || "post"; if (await BlogPost.exists({ slug })) slug += `-${Date.now().toString(36)}`;
    await BlogPost.create({ ...data, slug, author: s.uid, publishedAt: status === "published" ? new Date() : undefined });
  }
  await audit(s.uid, id && id !== "new" ? "update" : "create", "BlogPost", id); revalidatePath("/blog"); revalidatePath("/"); redirect("/admin/blog");
}
export async function deletePost(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB(); const id = str(f, "id", 40);
  await BlogPost.findByIdAndDelete(id); await audit(s.uid, "delete", "BlogPost", id); revalidatePath("/blog"); redirect("/admin/blog");
}

export async function saveProject(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB();
  const title = str(f, "title", 160); if (!title) redirect("/admin/projects");
  let slug = slugify(title); if (await Project.exists({ slug })) slug += `-${Date.now().toString(36)}`;
  await Project.create({ title, slug, area: ["newanext", "entrepreneurship", "education"].includes(str(f, "area")) ? str(f, "area") : "newanext",
    description: str(f, "description", 2000), role: str(f, "role", 300), status: str(f, "status") || "in_progress",
    tools: str(f, "tools", 300).split(",").map((t) => t.trim()).filter(Boolean), link: safeUrl(str(f, "link", 500)), published: f.get("published") === "on" });
  await audit(s.uid, "create", "Project"); revalidatePath("/", "layout"); redirect("/admin/projects");
}
export async function toggleProject(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB(); const id = str(f, "id", 40);
  const p = await Project.findById(id); if (p) { p.published = !p.published; await p.save(); }
  await audit(s.uid, "toggle", "Project", id); revalidatePath("/", "layout"); redirect("/admin/projects");
}
export async function deleteProject(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB(); const id = str(f, "id", 40);
  await Project.findByIdAndDelete(id); await audit(s.uid, "delete", "Project", id); revalidatePath("/", "layout"); redirect("/admin/projects");
}

export async function updateEnquiry(f: FormData) {
  const s = await requireRole(STAFF); await connectDB();
  const status = z.enum(["new", "contacted", "in_progress", "closed"]).parse(str(f, "status"));
  await Enquiry.findByIdAndUpdate(str(f, "id", 40), { status, followUpNotes: str(f, "notes", 2000) });
  await audit(s.uid, "update", "Enquiry", str(f, "id", 40)); redirect("/admin/enquiries");
}
export async function updateAppointment(f: FormData) {
  const s = await requireRole(STAFF); await connectDB();
  const status = z.enum(["pending", "approved", "rejected", "cancelled"]).parse(str(f, "status")); const id = str(f, "id", 40);
  const upd: any = { status, notes: str(f, "notes", 2000) };
  const nd = str(f, "date", 10), nt = str(f, "time", 5);
  if (nd && nt) { // reschedule: rely on the unique partial index to reject clashes
    if (status === "approved" || status === "pending") { const clash = await Appointment.exists({ _id: { $ne: id }, date: nd, time: nt, status: { $in: ["pending", "approved"] } }); if (clash) redirect("/admin/appointments?error=clash"); }
    upd.date = nd; upd.time = nt;
  }
  try { await Appointment.findByIdAndUpdate(id, upd); } catch (e: any) { if (e?.code === 11000) redirect("/admin/appointments?error=clash"); throw e; }
  await audit(s.uid, "update", "Appointment", id); redirect("/admin/appointments");
}

export async function saveSettings(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB();
  const table = (k: string) => lines(f, k).map((l) => l.split(/[|,\s]+/).map(Number)).filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && a >= 0 && a <= 40 && b >= 0 && b <= 9).map(([min, band]) => ({ min, band }));
  const data: any = { siteName: str(f, "siteName", 120), contactEmail: str(f, "contactEmail", 200), contactPhone: str(f, "contactPhone", 40), whatsapp: str(f, "whatsapp", 40), location: str(f, "location", 120),
    seoTitle: str(f, "seoTitle", 120), seoDescription: str(f, "seoDescription", 300),
    bookingWeekdays: str(f, "bookingWeekdays", 40).split(",").map(Number).filter((n) => n >= 0 && n <= 6),
    bookingSlots: str(f, "bookingSlots", 200).split(",").map((t) => t.trim()).filter((t) => /^\d{2}:\d{2}$/.test(t)),
    bandListening: table("bandListening"), bandReadingAcademic: table("bandReadingAcademic"), bandReadingGeneral: table("bandReadingGeneral") };
  await SiteSettings.findOneAndUpdate({}, data, { upsert: true });
  await audit(s.uid, "update", "SiteSettings"); revalidatePath("/", "layout"); redirect("/admin/settings?saved=1");
}

export async function saveLessonPlan(f: FormData) {
  const s = await requireRole(STAFF); await connectDB();
  const id = str(f, "id", 40); const title = str(f, "title", 200);
  if (!title) redirect(`/admin/lesson-plans/${id || "new"}?error=title`);
  const stages = lines(f, "stages").map(cols).map(([name, m, activity]) => ({ name, minutes: Math.max(0, Math.min(300, Number(m) || 0)), activity: activity || "" })).filter((x) => x.name);
  const duration = Math.max(5, Math.min(300, Number(str(f, "durationMinutes", 4)) || 60));
  const data: any = {
    title, path: ["general", "spoken", "grammar", "ielts"].includes(str(f, "path")) ? str(f, "path") : "general",
    level: ["beginner", "intermediate", "advanced"].includes(str(f, "level")) ? str(f, "level") : "intermediate",
    skillFocus: str(f, "skillFocus", 80), topic: str(f, "topic", 200), date: /^\d{4}-\d{2}-\d{2}$/.test(str(f, "date", 10)) ? str(f, "date", 10) : "",
    durationMinutes: duration, objectives: lines(f, "objectives").map((l) => clean(l)), materials: lines(f, "materials").map((l) => clean(l)), stages,
    assessment: str(f, "assessment", 2000), homework: str(f, "homework", 2000), reflection: str(f, "reflection", 3000),
    status: ["draft", "ready", "taught"].includes(str(f, "status")) ? str(f, "status") : "draft",
  };
  let planId = id;
  if (id && id !== "new") {
    const filter: any = { _id: id }; if (!ADMINS.includes(s.role)) filter.owner = s.uid; // mentors edit only their own
    await LessonPlan.findOneAndUpdate(filter, data);
  } else { planId = String((await LessonPlan.create({ ...data, owner: s.uid }))._id); }
  await audit(s.uid, id && id !== "new" ? "update" : "create", "LessonPlan", planId); redirect(`/admin/lesson-plans/${planId}?saved=1`);
}
export async function deleteLessonPlan(f: FormData) {
  const s = await requireRole(STAFF); await connectDB(); const id = str(f, "id", 40);
  const filter: any = { _id: id }; if (!ADMINS.includes(s.role)) filter.owner = s.uid;
  await LessonPlan.findOneAndDelete(filter); await audit(s.uid, "delete", "LessonPlan", id); redirect("/admin/lesson-plans");
}
export async function duplicateLessonPlan(f: FormData) {
  const s = await requireRole(STAFF); await connectDB(); const id = str(f, "id", 40);
  const filter: any = { _id: id }; if (!ADMINS.includes(s.role)) filter.owner = s.uid;
  const p: any = await LessonPlan.findOne(filter).lean(); if (!p) redirect("/admin/lesson-plans");
  const { _id, createdAt, updatedAt, __v, ...rest } = p;
  const copy = await LessonPlan.create({ ...rest, title: `${p.title} (copy)`, status: "draft", date: "", reflection: "", owner: s.uid });
  redirect(`/admin/lesson-plans/${copy._id}`);
}

// ---- IELTS practice tests ----
import { Test, Question, Submission } from "@/models";
const QTYPES = ["mcq", "fill", "tfng", "heading"];
export async function saveTest(f: FormData) {
  const s = await requireRole(STAFF); await connectDB();
  const id = str(f, "id", 40); const title = str(f, "title", 200);
  const mod = str(f, "module", 20); if (!title || !["listening", "reading", "writing"].includes(mod)) redirect(`/admin/tests/${id || "new"}?error=1`);
  const data: any = { title, module: mod, durationMinutes: Math.max(5, Math.min(180, Number(str(f, "durationMinutes", 4)) || 30)),
    audioUrl: safeUrl(str(f, "audioUrl", 500)), passage: raw(f, "passage", 20000), published: f.get("published") === "on" };
  // Questions: type | prompt | option;option;option | answer | explanation
  const qs = lines(f, "questions").map((l) => l.split("|").map((c) => c.trim())).filter((c) => c.length >= 4 && QTYPES.includes(c[0]) && c[1] && c[3])
    .map(([type, prompt, opts, answer, explanation]) => ({ type, prompt: clean(prompt), options: type === "tfng" ? ["True", "False", "Not Given"] : (opts || "").split(";").map((o) => clean(o)).filter(Boolean), answer: clean(answer), explanation: clean(explanation || "") }));
  if (mod !== "writing" && qs.length === 0) redirect(`/admin/tests/${id || "new"}?error=questions`);
  let tid = id;
  if (id && id !== "new") { await Test.findByIdAndUpdate(id, data); await Question.deleteMany({ test: id }); } else tid = String((await Test.create(data))._id);
  if (qs.length) await Question.insertMany(qs.map((q) => ({ ...q, test: tid })), { ordered: true });
  await audit(s.uid, id && id !== "new" ? "update" : "create", "Test", tid); redirect(`/admin/tests/${tid}?saved=1`);
}
export async function deleteTest(f: FormData) {
  const s = await requireRole(ADMINS); await connectDB(); const id = str(f, "id", 40);
  await Test.findByIdAndDelete(id); await Question.deleteMany({ test: id }); await audit(s.uid, "delete", "Test", id); redirect("/admin/tests");
}
export async function reviewSubmission(f: FormData) {
  const s = await requireRole(STAFF); await connectDB(); const id = str(f, "id", 40);
  await Submission.findByIdAndUpdate(id, { feedback: str(f, "feedback", 6000), status: "reviewed", reviewedBy: s.uid });
  await audit(s.uid, "review", "Submission", id); redirect("/admin/submissions");
}
