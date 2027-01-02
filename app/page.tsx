import { homeJsonLd } from "@/content/seo";
import { Nav } from "@/components/nav";
import { ScrollLine } from "@/components/scroll-line";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Metrics } from "@/components/metrics";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Certificates } from "@/components/certificates";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollLine />
      <main id="main">
        <Hero />
        <About />
        {/* <Metrics /> */}
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()) }}
      />
    </>
  );
}
