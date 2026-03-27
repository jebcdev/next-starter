import { RegisterForm } from "@/components/auth";
import { generateTitle } from "@/lib/layout-metadata";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: generateTitle("Registro"),    
    description: "Crea tu cuenta para acceder a todas las funcionalidades de nuestro sistema de autenticación seguro.",
  };
}

export default function RegisterPage() {
  return (
    <>
      <RegisterForm />  
    </>
  );
}