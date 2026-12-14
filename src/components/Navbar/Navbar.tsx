import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronRight,
  Mail,
  FileDown,
  User,
  Layers,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  MessageSquare,
  Copy,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin } from "../UI/BrandIcons";
import { personalInfo } from "../../data/portfolioData";

interface NavbarProps {
  onLogoClick: () => void;
  activeSection: string;
  onNavLinkClick?: () => void;
}

const NAV_ITEMS = [
  { label: "About", sub: "Philosophy & Core Skills", id: "about", icon: User },
  { label: "Skills", sub: "Tech Stack & Tooling", id: "skills", icon: Layers },
  { label: "Experience", sub: "Work History & Impact", id: "experience", icon: Briefcase },
  { label: "Projects", sub: "Featured Case Studies", id: "projects", icon: FolderGit2 },
  { label: "Education", sub: "Academic Background", id: "education", icon: GraduationCap },
  { label: "Certifications", sub: "Courses & Milestones", id: "certifications", icon: Award },
  { label: "Contact", sub: "Direct Message & Links", id: "contact", icon: MessageSquare },
];

export const Navbar: React.FC<NavbarProps> = ({
  onLogoClick,
  activeSection,
  onNavLinkClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.documentElement.classList.add("drawer-open");
      document.body.classList.add("drawer-open");
      wasOpenRef.current = true;
      window.setTimeout(() => closeButtonRef.current?.focus(), 60);
    } else {
      document.documentElement.classList.remove("drawer-open");
      document.body.classList.remove("drawer-open");
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
    }
    return () => {
      document.documentElement.classList.remove("drawer-open");
      document.body.classList.remove("drawer-open");
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavLinkClick) {
      onNavLinkClick();
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 76;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(personalInfo.email);
      }
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      setCopiedEmail(true);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-inner">
          <button
            type="button"
            className="nav-logo"
            onClick={onLogoClick}
            aria-label="Ravula Rahul Reddy — Home and developer console shortcut"
          >
            <span className="nav-logo-mark">RR</span>
            <span>Rahul Reddy</span>
          </button>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`nav-link ${isActive ? "active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="/ravularahulreddy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm font-mono"
            >
              Resume <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%", opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.85 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span className="nav-logo-mark">RR</span>
                  <div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                      {personalInfo.name}
                    </div>
                    <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                      {personalInfo.role}
                    </div>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="mobile-drawer-close"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="mobile-drawer-body">
                <div className="mobile-drawer-status">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="dot-pulse" aria-hidden="true" />
                    <span>Open to Frontend Roles</span>
                  </span>
                  <span style={{ opacity: 0.8 }}>{personalInfo.experienceYears} Yrs</span>
                </div>

                <nav aria-label="Mobile navigation">
                  <div className="mobile-drawer-section-label">
                    <span>Menu</span>
                    <span>ESC</span>
                  </div>
                  <ul className="mobile-nav">
                    {NAV_ITEMS.map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = activeSection === item.id;
                      return (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: 0.04 + idx * 0.025 }}
                        >
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => handleLinkClick(e, item.id)}
                            className={`nav-link ${isActive ? "active" : ""}`}
                            aria-current={isActive ? "location" : undefined}
                          >
                            <span className="mobile-nav-link-left">
                              <span className="mobile-nav-icon-box">
                                <Icon size={15} aria-hidden="true" />
                              </span>
                              <span className="mobile-nav-link-text">
                                <span>{item.label}</span>
                                <span className="mobile-nav-sub">{item.sub}</span>
                              </span>
                            </span>
                            <ChevronRight
                              size={16}
                              style={{ color: isActive ? "var(--accent-primary)" : "var(--text-muted)" }}
                              aria-hidden="true"
                            />
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="mobile-drawer-footer">
                <button
                  type="button"
                  className="mobile-drawer-quick-copy"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {personalInfo.email}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", color: "var(--accent-primary)", flexShrink: 0 }}>
                    {copiedEmail ? (
                      <>
                        <Check size={13} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" /> Copy
                      </>
                    )}
                  </span>
                </button>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
                  <a
                    href="/ravularahulreddy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm font-mono"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Resume <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href="/ravularahulreddy.pdf"
                    download="Ravula_Rahul_Reddy_Resume.pdf"
                    className="btn btn-secondary btn-sm font-mono"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <FileDown size={14} aria-hidden="true" /> Download
                  </a>
                </div>

                <div className="mobile-drawer-socials">
                  <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {personalInfo.location}
                  </span>
                  <div style={{ display: "flex", gap: "var(--space-2)" }}>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn-circle"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="GitHub Profile"
                    >
                      <Github size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn-circle"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="icon-btn-circle"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="Send Email"
                    >
                      <Mail size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
