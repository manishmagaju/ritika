# Ritika Rawal: personal brand and English education platform

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · MongoDB/Mongoose · Vercel-ready.

## Run locally
1. `npm install`
2. `cp .env.example .env.local` and fill `MONGODB_URI`, `AUTH_SECRET` (`openssl rand -base64 32`), `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`
3. `npm run seed:admin` (creates the first Super Admin)
4. `npm run dev`, then log in at `/login`; staff land in `/admin`

Without `MONGODB_URI` the public site still renders from built-in defaults; forms and login report that the database is not connected.

## Status by phase
| Phase | Status |
|---|---|
| 1 Brand identity, design system | Done: tokens, fonts (self-hosted), Header/Footer/Hero/Timeline/cards |
| 2 Home, About, NewaNext, Entrepreneurship, Contact | Done |
| 3 Admin auth + content management | Done: JWT cookie sessions, bcrypt, roles, audit log; profile, settings, projects, blog |
| 4 Blog + resources | Blog done (search, categories, pagination, related, share, Article JSON-LD). Rich-text editor, tags page and resource uploads still to do |
| 5 English platform | Grammar quizzes live (4 topics). Vocabulary/resources read from DB; admin screens for them still to do |
| 6 IELTS | Band estimator live. Timed Listening/Reading/Writing practice tests: admin builder, question navigation, server-side scoring, estimated band, writing submission, mentor feedback. Speaking recording, matching-headings UI and per-question audio timing still to do |
| 7 Student dashboard | Register/login, quiz history saved. Courses, lessons, assignments still to do |
| Lesson planning | Done: teacher lesson plans (timed stages, objectives, materials, homework, reflection), duplicate, print or save as PDF |
| 8 Appointments + enquiries | Done, with DB-level double-booking prevention. Email/WhatsApp notifications still to do |
| 9 AI | Not started (by design) |
| 10 Hardening + deploy | Partly: validation, rate limits, headers, sitemap, robots. Cloudinary upload, tests and a security review still to do |

## Content rules
Defaults contain only facts from the brief. Dates, degrees, scores, awards and statistics must be entered by Ritika in `/admin`.
All 27 Mongoose models exist in `src/models/index.ts`; only some have admin UI so far.
