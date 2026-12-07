import mongoose, { Schema, type InferSchemaType } from "mongoose";

const oid = (ref: string, required = false) => ({ type: Schema.Types.ObjectId, ref, required });
const make = <T extends Schema>(name: string, schema: T) =>
  (mongoose.models[name] as mongoose.Model<InferSchemaType<T>>) || mongoose.model<InferSchemaType<T>>(name, schema);
const S = (def: Record<string, any>, indexes: [Record<string, any>, Record<string, any>?][] = []) => {
  const s = new Schema(def, { timestamps: true });
  indexes.forEach(([f, o]) => s.index(f, o));
  return s;
};

export const ROLES = ["super_admin", "admin", "mentor", "student"] as const;
export type Role = (typeof ROLES)[number];

export const User = make("User", S({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ROLES, default: "student", index: true },
  learningPath: { type: String, enum: ["general", "spoken", "grammar", "ielts"], default: "general" },
  active: { type: Boolean, default: true },
}));

// Single-document site content, editable from /admin
export const Profile = make("Profile", S({
  name: String, headline: String, tagline: String, intro: String, bio: String,
  photoUrl: String, cvUrl: String, email: String, phone: String, location: String,
  philosophy: String, vision: String,
  roles: [String],
  socials: [{ label: String, url: String }],
  timeline: [{ title: String, period: String, body: String }],
}));
export const Education = make("Education", S({ profile: oid("Profile"), institution: String, program: String, period: String, order: Number }));
export const Experience = make("Experience", S({ profile: oid("Profile"), organisation: String, role: String, period: String, summary: String, order: Number }));
export const Skill = make("Skill", S({ name: { type: String, required: true }, group: String, order: Number }));

export const Project = make("Project", S({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true },
  area: { type: String, enum: ["newanext", "entrepreneurship", "education"], default: "newanext", index: true },
  description: String, role: String, objectives: [String], responsibilities: [String],
  status: { type: String, enum: ["idea", "in_progress", "live", "paused", "completed"], default: "in_progress" },
  tools: [String], gallery: [String], link: String, published: { type: Boolean, default: false }, order: Number,
}));

export const Course = make("Course", S({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true },
  path: { type: String, enum: ["general", "spoken", "grammar", "ielts"], default: "general" },
  summary: String, syllabus: [String], price: Number, currency: { type: String, default: "NPR" },
  mentor: oid("User"), published: { type: Boolean, default: false },
}));
export const Lesson = make("Lesson", S({ course: oid("Course", true), title: String, body: String, order: Number, published: Boolean }, [[{ course: 1, order: 1 }]]));
export const LearningMaterial = make("LearningMaterial", S({ title: String, kind: { type: String, enum: ["pdf", "link", "audio", "video"] }, url: String, category: String, course: oid("Course"), published: Boolean }));
export const Enrollment = make("Enrollment", S({ student: oid("User", true), course: oid("Course", true), status: { type: String, enum: ["active", "completed", "cancelled"], default: "active" } }, [[{ student: 1, course: 1 }, { unique: true }]]));
export const Assignment = make("Assignment", S({ course: oid("Course"), title: String, brief: String, dueAt: Date }));
export const Submission = make("Submission", S({ assignment: oid("Assignment"), test: oid("Test"), student: oid("User", true), kind: { type: String, enum: ["writing", "speaking", "file"] }, text: String, fileUrl: String, feedback: String, reviewedBy: oid("User"), status: { type: String, enum: ["submitted", "reviewed"], default: "submitted" } }, [[{ student: 1, createdAt: -1 }]]));
export const Quiz = make("Quiz", S({ title: String, topic: String, level: { type: String, enum: ["beginner", "intermediate", "advanced"] }, published: Boolean }));
export const Question = make("Question", S({ quiz: oid("Quiz"), test: oid("Test"), prompt: { type: String, required: true }, type: { type: String, enum: ["mcq", "fill", "tfng", "heading"], default: "mcq" }, options: [String], answer: String, explanation: String }));
export const Test = make("Test", S({ title: String, module: { type: String, enum: ["listening", "reading", "writing", "speaking"] }, durationMinutes: Number, audioUrl: String, passage: String, published: Boolean }));
export const TestAttempt = make("TestAttempt", S({ test: oid("Test"), student: oid("User", true), answers: Schema.Types.Mixed, startedAt: Date, submittedAt: Date }, [[{ student: 1, createdAt: -1 }]]));
export const TestResult = make("TestResult", S({ attempt: oid("TestAttempt"), student: oid("User"), correct: Number, total: Number, estimatedBand: Number, mentorFeedback: String }));
export const Progress = make("Progress", S({ student: oid("User", true), kind: { type: String, enum: ["quiz", "lesson", "test"] }, topic: String, score: Number, total: Number }, [[{ student: 1, createdAt: -1 }]]));
export const Vocabulary = make("Vocabulary", S({ word: { type: String, required: true }, meaning: String, pronunciation: String, example: String, synonyms: [String], antonyms: [String], category: String, savedBy: [oid("User")] }));

export const BlogCategory = make("BlogCategory", S({ name: { type: String, required: true }, slug: { type: String, required: true, unique: true } }));
export const BlogPost = make("BlogPost", S({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true },
  excerpt: String, body: { type: String, required: true }, category: String, tags: [String],
  featuredImage: String, featured: { type: Boolean, default: false },
  status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
  publishedAt: Date, readingMinutes: Number, seoTitle: String, seoDescription: String, author: oid("User"),
}, [[{ status: 1, publishedAt: -1 }]]));

export const Appointment = make("Appointment", S({
  service: { type: String, enum: ["english-consultation", "ielts-assessment", "mentorship", "education-guidance"], required: true },
  date: { type: String, required: true }, time: { type: String, required: true }, // "YYYY-MM-DD", "HH:mm" (Nepal time)
  name: { type: String, required: true }, email: { type: String, required: true }, phone: String, message: String,
  status: { type: String, enum: ["pending", "approved", "rejected", "cancelled"], default: "pending", index: true },
  notes: String,
}, [[{ date: 1, time: 1 }, { unique: true, partialFilterExpression: { status: { $in: ["pending", "approved"] } } }]]));

export const Enquiry = make("Enquiry", S({
  name: { type: String, required: true }, email: { type: String, required: true }, phone: String,
  topic: String, message: { type: String, required: true },
  status: { type: String, enum: ["new", "contacted", "in_progress", "closed"], default: "new", index: true },
  followUpNotes: String,
}));
export const Testimonial = make("Testimonial", S({ author: String, context: String, quote: String, authorised: { type: Boolean, default: false }, published: { type: Boolean, default: false } }));
export const Notification = make("Notification", S({ user: oid("User", true), title: String, body: String, read: { type: Boolean, default: false } }, [[{ user: 1, read: 1 }]]));
export const AuditLog = make("AuditLog", S({ actor: oid("User"), action: String, entity: String, entityId: String, meta: Schema.Types.Mixed }, [[{ createdAt: -1 }]]));

export const SiteSettings = make("SiteSettings", S({
  siteName: String, contactEmail: String, contactPhone: String, whatsapp: String, location: String,
  seoTitle: String, seoDescription: String,
  bookingWeekdays: { type: [Number], default: [0, 1, 2, 3, 4, 5] },   // 0 = Sunday (Nepal working week starts Sunday)
  bookingSlots: { type: [String], default: ["10:00", "11:00", "14:00", "15:00", "16:00"] },
  bandListening: [{ min: Number, band: Number }],
  bandReadingAcademic: [{ min: Number, band: Number }],
  bandReadingGeneral: [{ min: Number, band: Number }],
}));

// Teacher lesson plans (private to the author; admins can see all)
export const LessonPlan = make("LessonPlan", S({
  title: { type: String, required: true, trim: true },
  owner: oid("User", true),
  path: { type: String, enum: ["general", "spoken", "grammar", "ielts"], default: "general" },
  level: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "intermediate" },
  skillFocus: String, topic: String, date: String, durationMinutes: { type: Number, default: 60 },
  objectives: [String], materials: [String],
  stages: [{ name: String, minutes: Number, activity: String }],
  assessment: String, homework: String, reflection: String,
  status: { type: String, enum: ["draft", "ready", "taught"], default: "draft", index: true },
}, [[{ owner: 1, updatedAt: -1 }]]));
