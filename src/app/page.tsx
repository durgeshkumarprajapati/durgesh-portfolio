import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />

      <footer className="py-8 text-center text-sm text-[var(--secondary)] border-t border-[var(--border)] mt-12 bg-white">
        <p>© {new Date().getFullYear()} Durgesh Kumar Prajapati. All rights reserved.</p>
      </footer>
    </main>
  );
}
