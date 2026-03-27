import type { Metadata } from "next";
import {
    generateTitle,
    generateDescription,
} from "@/lib/layout-metadata";
import { getSessionDetails } from "@/actions/auth/session-details";
import { notFound, redirect } from "next/navigation";
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: generateTitle("Dashboard"),
        description: generateDescription(
            "Panel de administración - solo para usuarios con rol admin",
        ),
    };
}

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { isAuthenticated, isAdmin } = await getSessionDetails();
    if (!isAuthenticated) redirect("/login");
    if (!isAdmin) notFound();
    return <main className={`p-0.5 antialiased`}>{children}</main>;
}
