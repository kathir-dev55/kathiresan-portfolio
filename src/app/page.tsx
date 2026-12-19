import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { Stats, TechMarquee } from "@/components/sections/marquee-stats";
import { Projects } from "@/components/sections/projects";
import { StackBento } from "@/components/sections/stack-bento";
import { education, experience, profile, site, skills } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site.url,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Madurai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: experience[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsLanguage: profile.languages,
  knowsAbout: [...skills.frontend.slice(0, 5), ...skills.backend.slice(0, 6), ...skills.database],
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <Stats />
        <About />
        <StackBento />
        <Projects />
        <Experience />
        <Impact />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
