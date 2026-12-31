import "./fonts.css";
import { profile, base } from "@/data/meta";
import { Preferences } from "@/i18n/preferences";
import { Navigation, Hero, About, Contact, Footer } from "@/components/Profile";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Dashboard from "@/components/Dashboard";
import Toolkit from "@/components/Toolkit";
import Certificates from "@/components/Certificates";
export default function Home() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Nguyễn Xuân Văn",
          url: base,
          image: base + "/portrait.webp",
          sameAs: [profile.linkedin, "https://github.com/ngxuanvan"],
        })}
      </script>
      <Preferences>
        <Navigation />
        <main id="top">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Dashboard />
          <Toolkit />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </Preferences>
    </>
  );
}
