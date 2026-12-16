import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndStacks from "@/components/AboutAndStacks";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutAndStacks />
        <ProjectsShowcase />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
