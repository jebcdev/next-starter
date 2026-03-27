import { generateTitle } from "@/lib/layout-metadata";
import type { Metadata } from "next";
import { getSessionDetails } from "@/actions/auth/session-details";
import { UserProfile } from "@/components/profile/UserProfile";
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: generateTitle("Perfil"),
        description: " Página de perfil del usuario",
    };
}

export default async function ProfilePage() {
    const { currentUser } = await getSessionDetails();
    return (
        <>
            <main>
                <h1>Perfil</h1>
                <p>Bienvenido a tu página de perfil.</p>
                <UserProfile user={currentUser!} />
            </main>
        </>
    );
}
