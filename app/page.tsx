import { About } from "@/components/main/about";
import { Certifications } from "@/components/main/certifications";
import { Contact } from "@/components/main/contact";
import { Encryption } from "@/components/main/encryption";
import { Experience } from "@/components/main/experience";
import { Hero } from "@/components/main/hero";
import { Leadership } from "@/components/main/leadership";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <About />
        <Skills />
        <Encryption />
        <Experience />
        <Projects />
        <Certifications />
        <Leadership />
        <Contact />
      </div>
    </main>
  );
}
