import React, { useEffect } from "react";
import {
  ExternalLink,
  ArrowRight,
  X,
  Cpu,
  Code2,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Layout,
  ShoppingBag,
  CreditCard,
  Search,
  CalendarClock,
  Stethoscope,
  Users,
} from "lucide-react";
import { Github } from "../UI/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { projects } from "../../data/portfolioData";
import type { Project } from "../../data/portfolioData";

interface ProjectsProps {
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ selectedProject, setSelectedProject }) => {
  useEffect(() => {
    if (selectedProject) {
      document.documentElement.classList.add("modal-open");
      document.body.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, setSelectedProject]);

  const renderMockupPreview = (mockup: string) => {
    if (mockup === "pudami-mockup") {
      return (
        <div className="project-visual-mockup project-visual-pudami" aria-hidden="true">
          <div className="mockup-chrome">
            <div className="mockup-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="mockup-url">pudami-stores.app</span>
            <span className="font-mono" style={{ fontSize: "0.62rem", color: "#34d399" }}>
              ● LIVE
            </span>
          </div>
          <div className="mockup-canvas">
            <div className="mockup-ui-row">
              <div className="mockup-tile">
                <span className="mockup-pill mockup-pill-indigo">Catalog</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                  <Search size={13} className="text-accent" />
                  <span>Live Filter</span>
                </div>
                <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                  Instant query
                </span>
              </div>
              <div className="mockup-tile">
                <span className="mockup-pill">Cart Engine</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                  <ShoppingBag size={13} className="text-accent" />
                  <span>Redux Sync</span>
                </div>
                <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                  Guest + User
                </span>
              </div>
              <div className="mockup-tile">
                <span className="mockup-pill mockup-pill-indigo">Checkout</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                  <CreditCard size={13} className="text-accent" />
                  <span>Stripe API</span>
                </div>
                <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                  Webhooks
                </span>
              </div>
            </div>
            <div className="mockup-caption-bar">
              <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-primary)", fontWeight: 600 }}>
                Pudami Stores · E-Commerce
              </span>
              <span className="font-mono text-accent" style={{ fontSize: "0.66rem" }}>
                +40% FASTER UI
              </span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="project-visual-mockup project-visual-medical" aria-hidden="true">
        <div className="mockup-chrome">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-url">medstaff-portal.app</span>
          <span className="font-mono" style={{ fontSize: "0.62rem", color: "#34d399" }}>
            ● SECURED
          </span>
        </div>
        <div className="mockup-canvas">
          <div className="mockup-ui-row">
            <div className="mockup-tile">
              <span className="mockup-pill">RBAC</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                <Users size={13} className="text-accent" />
                <span>3 Portals</span>
              </div>
              <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                JWT Claims
              </span>
            </div>
            <div className="mockup-tile">
              <span className="mockup-pill mockup-pill-indigo">Schedule</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                <CalendarClock size={13} className="text-accent" />
                <span>Slot Matrix</span>
              </div>
              <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                Conflict Guard
              </span>
            </div>
            <div className="mockup-tile">
              <span className="mockup-pill">EHR View</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-primary)", fontSize: "0.72rem", fontWeight: 600 }}>
                <Stethoscope size={13} className="text-accent" />
                <span>Visit Logs</span>
              </div>
              <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                Axios Layer
              </span>
            </div>
          </div>
          <div className="mockup-caption-bar">
            <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-primary)", fontWeight: 600 }}>
              Medical Staff · Hospital Portal
            </span>
            <span className="font-mono text-accent" style={{ fontSize: "0.66rem" }}>
              ROUTE CODE-SPLIT
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className={`portfolio-section ${selectedProject ? "active-modal" : ""}`} id="projects">
      <div className="section-container">
        <SectionHeader
          number="04"
          eyebrowLabel="Selected Work"
          title="Featured Work & Projects"
          subtitle="Detailed architectures and code contributions for systems I have designed."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="premium-card project-card"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Explore case study for ${project.title}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              {renderMockupPreview(project.imageMockup)}

              <div className="project-card-header">
                <span className="project-card-kicker">{project.subtitle.toUpperCase()}</span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>

              <div className="project-card-tech">
                {project.tech.slice(0, 5).map((techItem) => (
                  <span key={techItem} className="badge badge-outline font-mono">
                    {techItem}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="badge badge-outline font-mono text-accent">
                    +{project.tech.length - 5} MORE
                  </span>
                )}
              </div>

              <div className="project-card-footer">
                <span>Explore Case Study</span>
                <ArrowRight size={16} className="project-arrow" aria-hidden="true" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Case Study Modal Dialog */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key="project-modal"
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-project-title"
                initial={{ scale: 0.97, y: 12, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.97, y: 12, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-topbar">
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", flexWrap: "wrap" }}>
                    <span className="badge badge-outline font-mono" style={{ borderColor: "rgba(56, 189, 248, 0.35)", color: "var(--accent-primary)" }}>
                      CASE STUDY
                    </span>
                    <span className="font-mono text-muted" style={{ fontSize: "0.78rem" }}>
                      {selectedProject.role.toUpperCase()}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study modal"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="modal-body">
                  <div className="modal-header">
                    <h2 id="modal-project-title" className="modal-title">
                      {selectedProject.title}
                    </h2>
                    <p className="modal-subtitle">{selectedProject.subtitle}</p>
                    <div style={{ marginTop: "var(--space-2)" }}>
                      {renderMockupPreview(selectedProject.imageMockup)}
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">
                      <Code2 size={16} aria-hidden="true" /> Stack Details
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="badge badge-outline font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid-cols-2">
                    <div className="modal-section">
                      <div className="modal-section-title">
                        <Layout size={16} aria-hidden="true" /> Key Features
                      </div>
                      <ul className="timeline-bullets">
                        {selectedProject.features.map((feature, fIdx) => (
                          <li key={fIdx}>{feature}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="modal-section">
                      <div className="modal-section-title">
                        <Cpu size={16} aria-hidden="true" /> My Contributions
                      </div>
                      <ul className="timeline-bullets">
                        {selectedProject.contributions.map((contribution, cIdx) => (
                          <li key={cIdx}>{contribution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">
                      <Sparkles size={16} aria-hidden="true" /> Architectural Highlights
                    </div>
                    <div className="modal-highlight-grid">
                      {selectedProject.highlights.map((h, hIdx) => (
                        <div
                          key={hIdx}
                          style={{
                            background: "var(--bg-surface-elevated)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "var(--radius-md)",
                            padding: "var(--space-4)",
                          }}
                        >
                          <h3 style={{ fontSize: "0.975rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                            {h.title}
                          </h3>
                          <p style={{ fontSize: "0.875rem", lineHeight: 1.55 }}>{h.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid-cols-2">
                    <div className="modal-section">
                      <div className="modal-section-title">
                        <AlertTriangle size={16} aria-hidden="true" /> Key Engineering Challenges
                      </div>
                      <p style={{ fontSize: "0.925rem", lineHeight: 1.6 }}>
                        {selectedProject.challenges}
                      </p>
                    </div>

                    <div className="modal-section">
                      <div className="modal-section-title">
                        <ShieldCheck size={16} aria-hidden="true" /> Performance Considerations
                      </div>
                      <p style={{ fontSize: "0.925rem", lineHeight: 1.6 }}>
                        {selectedProject.performance}
                      </p>
                    </div>
                  </div>

                  <div className="modal-actions">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary font-mono"
                    >
                      <Github size={15} aria-hidden="true" /> Repository Link
                    </a>
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary font-mono"
                      >
                        <ExternalLink size={15} aria-hidden="true" /> Launch Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
