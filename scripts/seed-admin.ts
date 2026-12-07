import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { User } from "../src/models";

async function main() {
  const { MONGODB_URI, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_NAME } = process.env;
  if (!MONGODB_URI || !SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) throw new Error("Set MONGODB_URI, SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local");
  if (SEED_ADMIN_PASSWORD.length < 12) throw new Error("Use a password of at least 12 characters");
  await mongoose.connect(MONGODB_URI);
  const email = SEED_ADMIN_EMAIL.toLowerCase();
  const passwordHash = await bcrypt.hash(SEED_ADMIN_PASSWORD, 12);
  await User.findOneAndUpdate({ email }, { name: SEED_ADMIN_NAME || "Admin", email, passwordHash, role: "super_admin", active: true }, { upsert: true });
  console.log(`Super admin ready: ${email}`);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e.message); process.exit(1); });
