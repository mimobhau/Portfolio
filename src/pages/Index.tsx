import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Services } from "@/components/portfolio/Services";
import { Contact } from "@/components/portfolio/Contact";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tanveer Hossain",
    jobTitle: "MERN Stack Developer",
    url: "/",
    sameAs: ["#", "#"],
  };

  return (
    <div>
      <Navbar />
      <main>
        {/* Single H1 for SEO */}
        <h1 className="sr-only">Tanveer Hossain – MERN Stack Developer Portfolio</h1>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer className="py-10 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Tanveer Hossain</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
};

export default Index;
