import Navigation from "@/components/Navigation";
import Intro from "@/components/Intro";
import WorkFilterProvider from "@/components/WorkFilter";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import OpenSource from "@/components/OpenSource";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Intro />
        <WorkFilterProvider>
          <Work />
          <Skills />
        </WorkFilterProvider>
        <OpenSource />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
