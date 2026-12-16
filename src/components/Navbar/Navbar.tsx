import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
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
  { label: "About", num: "01", id: "about", icon: User },
  { label: "Skills", num: "02", id: "skills", icon: Layers },
  { label: "Experience", num: "03", id: "experience", icon: Briefcase },
  { label: "Projects", num: "04", id: "projects", icon: FolderGit2 },
  { label: "Education", num: "07", id: "education", icon: GraduationCap },
  { label: "Certifications", num: "08", id: "certifications", icon: Award },
  { label: "Contact", num: "10", id: "contact", icon: MessageSquare },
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
  const closedByDesktopResizeRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setIsMobileMenuOpen((prev) => {
          if (prev) {
            closedByDesktopResizeRef.current = true;
          }
          return false;
        });
      }
    };

    handleBreakpointChange(mediaQuery);
    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () => mediaQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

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
      closedByDesktopResizeRef.current = false;
      document.documentElement.classList.add("drawer-open");
      document.body.classList.add("drawer-open");
      wasOpenRef.current = true;
      window.setTimeout(() => closeButtonRef.current?.focus(), 60);
    } else {
      document.documentElement.classList.remove("drawer-open");
      document.body.classList.remove("drawer-open");
      if (wasOpenRef.current && !closedByDesktopResizeRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      closedByDesktopResizeRef.current = false;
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
            transition={{ duration: 0.18 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-header">
                <div className="mobile-drawer-identity">
                  <span className="nav-logo-mark">RR</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="mobile-drawer-name">{personalInfo.name}</div>
                    <div className="mobile-drawer-role">
                      <span className="dot-pulse" aria-hidden="true" />
                      <span>Available · {personalInfo.experienceYears} Yrs React.js</span>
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
                <nav aria-label="Mobile navigation">
                  <div className="mobile-drawer-section-label">Navigate</div>
                  <ul className="mobile-nav">
                    {NAV_ITEMS.map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = activeSection === item.id;
                      return (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.18, delay: 0.03 + idx * 0.02 }}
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
                              <span>{item.label}</span>
                            </span>
                            <span className="mobile-nav-index">{item.num}</span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="mobile-drawer-footer">
                <div className="mobile-drawer-cta-row">
                  <a
                    href="/ravularahulreddy.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-drawer-primary btn-sm font-mono"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    View Resume <ArrowUpRight size={14} aria-hidden="true" />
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

                <div className="mobile-drawer-bottom-bar">
                  <button
                    type="button"
                    className="mobile-drawer-quick-copy"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} className="text-accent" aria-hidden="true" />
                        <span className="text-accent">Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          Copy email
                        </span>
                      </>
                    )}
                  </button>

                  <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn-circle"
                      style={{ width: "34px", height: "34px" }}
                      aria-label="GitHub Profile"
                    >
                      <Github size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn-circle"
                      style={{ width: "34px", height: "34px" }}
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="icon-btn-circle"
                      style={{ width: "34px", height: "34px" }}
                      aria-label="Send Email"
                    >
                      <Mail size={15} aria-hidden="true" />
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
