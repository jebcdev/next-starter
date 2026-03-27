import {
    generateDescription,
    generateTitle,
} from "@/lib/layout-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: generateTitle("Inicio"),
    description: generateDescription(
        "Descubre el proyecto educativo de autenticación y control de acceso",
    ),
};

export default function HomePage() {
    return (
        <>
            <main>
                <h1>Home Page</h1>
            </main>
        </>
    );
}
