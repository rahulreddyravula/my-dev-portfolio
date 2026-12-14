import React, { useEffect } from "react";
import { motion } from "framer-motion";

interface LoadingProps {
  onComplete: () => void;
}

export const Loading: React.FC<LoadingProps> = ({ onComplete }) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeoutMs = prefersReducedMotion ? 50 : 700;
    const timer = window.setTimeout(onComplete, timeoutMs);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.25, delay: 0.45, ease: "easeOut" }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loading-logo-orbit" aria-hidden="true">
        <div className="loading-logo-dot" />
        <span className="loading-logo-text text-gradient">RR</span>
      </div>

      <div style={{ textAlign: "center" }}>
        <p style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "0.18em", color: "var(--text-primary)" }}>
          RAVULA RAHUL REDDY
        </p>
        <p className="font-mono text-accent" style={{ fontSize: "0.78rem", letterSpacing: "0.08em", marginTop: "0.25rem" }}>
          // React.js Frontend Developer
        </p>
      </div>

      <div className="loading-progress-track" aria-hidden="true">
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--accent-gradient)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

export default Loading;
