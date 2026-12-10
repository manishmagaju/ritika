import Link from "next/link";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Create a student account", robots: { index: false } };
export default function Page() { return (<div className="wrap max-w-md py-16"><h1 className="mb-6 text-3xl font-semibold">Create a student account</h1><AuthForm mode="register" /><p className="mt-5 text-sm text-slate-600">Already registered? <Link className="text-royal" href="/login">Log in</Link></p></div>); }
