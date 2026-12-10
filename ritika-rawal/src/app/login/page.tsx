import Link from "next/link";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Log in", robots: { index: false } };
export default function Page({ searchParams }: { searchParams: { next?: string } }) {
  const next = searchParams.next?.startsWith("/") && !searchParams.next.startsWith("//") ? searchParams.next : "/learn";
  return (<div className="wrap max-w-md py-16"><h1 className="mb-6 text-3xl font-semibold">Log in</h1><AuthForm mode="login" next={next} /><p className="mt-5 text-sm text-slate-600">New student? <Link className="text-royal" href="/register">Create an account</Link></p></div>);
}
