import { generateDescription, generateTitle } from "@/lib/layout-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title:generateTitle("Home"),
    description: generateDescription("Welcome to the Home Page"),
};

export default function HomePage() {
  return (
    <>
      <main>
        <h1>
          Home Page
        </h1>
        
      </main>
    </>
  );
}