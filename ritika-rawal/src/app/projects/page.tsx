import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
export const revalidate = 60;
export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };
export default function Page() { return (<><PageHeader title="Projects" /><div className="wrap py-12"><ProjectList /></div></>); }
