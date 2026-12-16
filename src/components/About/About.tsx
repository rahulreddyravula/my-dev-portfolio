import React from "react";
import { Layout, Zap, Cpu, RefreshCw, Smartphone, ShieldCheck, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { personalInfo } from "../../data/portfolioData";

const CAPABILITIES = [
  {
    icon: <Cpu size={20} aria-hidden="true" />,
    title: "Frontend Architecture",
    desc: "Structuring projects with modular folders, predictable directories, and strict TypeScript compilation configurations.",
  },
  {
    icon: <Zap size={20} aria-hidden="true" />,
    title: "Performance",
    desc: "Applying route-based code splitting, lazy loading resources, and managing clean dependency trees.",
  },
  {
    icon: <RefreshCw size={20} aria-hidden="true" />,
    title: "API Integration",
    desc: "Synchronizing state with REST services using Axios, custom interceptors, and robust request handling logic.",
  },
  {
    icon: <Layout size={20} aria-hidden="true" />,
    title: "Reusable Components",
    desc: "Building highly reusable UI components with flexible props and decoupled state management.",
  },
  {
    icon: <Smartphone size={20} aria-hidden="true" />,
    title: "Responsive Design",
    desc: "Formulating fluid layouts using modern CSS Flexbox and Grid, tested across standard breakpoint dimensions.",
  },
  {
    icon: <ShieldCheck size={20} aria-hidden="true" />,
    title: "Authentication",
    desc: "Securing routes and managing token storage securely with JWT and Axios interceptors.",
  },
];

export const About: React.FC = () => {
  return (
    <section className="portfolio-section" id="about">
      <div className="section-container">
        <SectionHeader
          number="01"
          eyebrowLabel="About"
          title="Frontend Engineer building fast, resilient, accessible products."
          subtitle="React.js developer with 2+ years of experience crafting scalable, accessible, high-throughput web interfaces."
        />

        <div className="about-layout">
          <div className="about-intro-grid">
            <div className="premium-card static-card about-bio-card">
              <p className="about-bio-lead">{personalInfo.bio}</p>
              <p className="about-bio-body">
                I focus on building performant frontend architectures. Rather than just making things look pretty, I treat frontend engineering as a discipline—prioritizing clean code, type safety, modular systems, and smooth application flows.
              </p>
            </div>

            <div className="about-meta-stack">
              <div className="premium-card about-meta-card">
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                  <div className="icon-tile">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="about-meta-label">Based In</span>
                    <div className="about-meta-value">{personalInfo.location}</div>
                  </div>
                </div>
              </div>

              <div className="premium-card about-meta-card">
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                  <div className="icon-tile">
                    <Briefcase size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="about-meta-label">Professional Experience</span>
                    <div className="about-meta-value">{personalInfo.experienceYears} Years in Front-End Engineering</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="about-capabilities-title">// CORE CAPABILITIES</h3>
            <div className="about-grid">
              {CAPABILITIES.map((card, index) => (
                <motion.article
                  key={card.title}
                  className="premium-card capability-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <div className="icon-tile">{card.icon}</div>
                  <h4 className="capability-card-title">{card.title}</h4>
                  <p className="capability-card-desc">{card.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
