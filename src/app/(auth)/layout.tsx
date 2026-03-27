import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "",
        description: "",
    };
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
            <main className={`p-0.5 antialiased`}>
                {children}
            </main>
    );
}