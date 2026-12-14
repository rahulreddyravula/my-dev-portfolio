import React from "react";
import { Mail, ArrowDown, ArrowRight, FileDown, ShieldCheck, Cpu, Globe, Layout } from "lucide-react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "../UI/BrandIcons";
import { personalInfo } from "../../data/portfolioData";

const TECH_NODES = [
  {
    id: "react",
    title: "React.js",
    subtitle: "COMPONENT SYSTEM",
    desc: "Declarative, modular UI architecture with reusable components.",
    icon: <Layout size={18} style={{ color: "#38bdf8" }} aria-hidden="true" />,
    className: "tech-card-react",
  },
  {
    id: "ts",
    title: "TypeScript",
    subtitle: "STATIC TYPING",
    desc: "Compile-time correctness, strict interfaces, and reliable refactoring.",
    icon: <ShieldCheck size={18} style={{ color: "#60a5fa" }} aria-hidden="true" />,
    className: "tech-card-ts",
  },
  {
    id: "redux",
    title: "Redux Toolkit",
    subtitle: "STATE ENGINE",
    desc: "Predictable sliced stores for centralized state management.",
    icon: <Cpu size={18} style={{ color: "#818cf8" }} aria-hidden="true" />,
    className: "tech-card-redux",
  },
  {
    id: "api",
    title: "REST APIs",
    subtitle: "AXIOS DATA SYNC",
    desc: "Structured network integration and unified request middleware.",
    icon: <Globe size={18} style={{ color: "#f59e0b" }} aria-hidden="true" />,
    className: "tech-card-api",
  },
];

export const Hero: React.FC = () => {
  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      const offset = 76;
      const top = projectsSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="hero-section" id="hero">
      <div className="section-container">
        <div className="hero-grid">
          {/* Left Side: Identity & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hero-info-container"
          >
            <motion.div variants={itemVariants}>
              <div className="badge badge-avail">
                <span className="dot-pulse" aria-hidden="true" />
                <span className="font-mono">Open to Frontend / React.js Opportunities</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <span className="hero-role-eyebrow">React.js Frontend Engineer</span>
              <h1 className="hero-title">
                Ravula
                <br />
                <span className="text-gradient">Rahul Reddy</span>
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="hero-tagline">
              {personalInfo.tagline}
            </motion.p>

            <motion.div variants={itemVariants} className="hero-buttons-container">
              <button type="button" onClick={handleScrollToProjects} className="btn btn-primary font-mono">
                View Case Studies <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href="/ravularahulreddy.pdf"
                download="Ravula_Rahul_Reddy_Resume.pdf"
                className="btn btn-secondary font-mono"
              >
                <FileDown size={16} aria-hidden="true" /> Resume PDF
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-metrics-strip">
              <div className="hero-metric-item">
                <span className="hero-metric-value">{personalInfo.experienceYears} Yrs</span>
                <span className="hero-metric-label">React.js Production</span>
              </div>
              <div className="hero-metric-item">
                <span className="hero-metric-value">TypeScript</span>
                <span className="hero-metric-label">Strict Type Safety</span>
              </div>
              <div className="hero-metric-item">
                <span className="hero-metric-value">REST + JWT</span>
                <span className="hero-metric-label">Full-Stack Sync</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-connect-container">
              <span className="hero-connect-label">CONNECT</span>
              <div className="hero-social-icons">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn-circle"
                  aria-label="GitHub Profile"
                >
                  <Github size={18} aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn-circle"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="icon-btn-circle"
                  aria-label="Send Email"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Engineering Stack Bento Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="hero-stack-panel"
          >
            <div className="hero-stack-panel-header">
              <div className="hero-stack-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-stack-tag">core-architecture.config.ts</span>
            </div>

            <div className="hero-tech-grid">
              {TECH_NODES.map((node) => (
                <div key={node.id} className={`tech-card ${node.className}`}>
                  <div className="tech-card-top">
                    <div className="tech-card-icon-wrapper">{node.icon}</div>
                    <div>
                      <h2 className="tech-card-title">{node.title}</h2>
                      <span className="tech-card-subtitle">{node.subtitle}</span>
                    </div>
                  </div>
                  <p className="tech-card-desc">{node.desc}</p>
                </div>
              ))}
            </div>

            <div className="hero-stack-footer">
              <span>BASE: {personalInfo.location}</span>
              <span className="text-accent">PRODUCTION READY</span>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        className="hero-scroll-cue"
        onClick={handleScrollToProjects}
        aria-label="Scroll to projects section"
      >
        <span>SCROLL</span>
        <ArrowDown size={14} className="text-accent" aria-hidden="true" />
      </button>
    </section>
  );
};

export default Hero;
