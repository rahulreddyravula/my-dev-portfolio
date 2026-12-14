import { useState, useEffect } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Architecture from "./components/Architecture/Architecture";
import Performance from "./components/Performance/Performance";
import Education from "./components/Education/Education";
import Certifications from "./components/Certifications/Certifications";
import Achievements from "./components/Achievements/Achievements";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Loading from "./components/Loading/Loading";
import Terminal from "./components/Terminal/Terminal";
import type { Project } from "./data/portfolioData";

const SECTION_NAV_MAP: Array<{ id: string; navId: string }> = [
  { id: "hero", navId: "hero" },
  { id: "about", navId: "about" },
  { id: "skills", navId: "skills" },
  { id: "experience", navId: "experience" },
  { id: "projects", navId: "projects" },
  { id: "architecture", navId: "projects" },
  { id: "performance", navId: "projects" },
  { id: "education", navId: "education" },
  { id: "certifications", navId: "certifications" },
  { id: "achievements", navId: "certifications" },
  { id: "contact", navId: "contact" },
];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [, setLogoClicks] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Throttled cursor spotlight and card glow tracking (desktop pointer devices only)
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let lastX = -300;
    let lastY = -300;

    const updateSpotlight = () => {
      rafId = 0;
      document.documentElement.style.setProperty("--spotlight-x", `${lastX}px`);
      document.documentElement.style.setProperty("--spotlight-y", `${lastY}px`);

      const target = document.elementFromPoint(lastX, lastY);
      const card = target?.closest(".premium-card") as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${lastX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${lastY - rect.top}px`);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Track active section for navigation highlighting
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const scrollPosition = window.scrollY + 180;

      for (let i = SECTION_NAV_MAP.length - 1; i >= 0; i--) {
        const { id, navId } = SECTION_NAV_MAP[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(navId);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  // Click logo 5 times to open Terminal Easter Egg
  const handleLogoClick = () => {
    setSelectedProject(null);
    setLogoClicks((prev) => {
      const nextClicks = prev + 1;
      if (nextClicks >= 5) {
        setTerminalOpen(true);
        return 0;
      }
      return nextClicks;
    });
  };

  if (isLoading) {
    return (
      <MotionConfig reducedMotion="user">
        <Loading onComplete={() => setIsLoading(false)} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <div className="bg-spotlight" aria-hidden="true" />

      <Navbar
        onLogoClick={handleLogoClick}
        activeSection={activeSection}
        onNavLinkClick={() => setSelectedProject(null)}
      />

      <main id="main-content" style={{ position: "relative" }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
        <Architecture />
        <Performance />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer onLogoClick={handleLogoClick} />

      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </MotionConfig>
  );
}

export default App;
