import { generateTitle } from "@/lib/layout-metadata";
import type { Metadata } from "next";
import { getSessionDetails } from "@/actions/auth/session-details";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: generateTitle(""),
        description: "",
    };
}

export default async function PrivateLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { isAuthenticated } = await getSessionDetails();
    if (!isAuthenticated) redirect("/login");
    return <>{children}</>;
}
