import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "../UI/BrandIcons";
import { personalInfo } from "../../data/portfolioData";

interface FooterProps {
  onLogoClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onLogoClick }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="section-container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <button
              type="button"
              className="nav-logo"
              onClick={onLogoClick}
              aria-label="Rahul Reddy — Scroll or open developer console"
            >
              <span className="nav-logo-mark">RR</span>
              <span>Rahul Reddy</span>
            </button>
            <p className="font-mono text-accent" style={{ fontSize: "0.8rem" }}>
              {personalInfo.role}
            </p>
          </div>

          <div className="footer-actions">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn-circle"
              aria-label="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn-circle"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="icon-btn-circle"
              aria-label="Email"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="icon-btn-circle"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
          <div className="footer-resume-links">
            <a href="/ravularahulreddy.txt" download="Ravula_Rahul_Reddy_Resume.txt">
              Download Text Resume
            </a>
            <span aria-hidden="true">|</span>
            <a href="/ravularahulreddy.pdf" target="_blank" rel="noopener noreferrer">
              View PDF Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
