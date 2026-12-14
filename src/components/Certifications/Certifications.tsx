import React from "react";
import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { certifications } from "../../data/portfolioData";

export const Certifications: React.FC = () => {
  return (
    <section className="portfolio-section" id="certifications">
      <div className="section-container">
        <SectionHeader
          number="08"
          eyebrowLabel="Credentials"
          title="Professional Certifications"
          subtitle="Specialized industry courses and technical program achievements."
        />

        <div className="about-grid">
          {certifications.map((cert, idx) => (
            <motion.article
              key={`${cert.name}-${idx}`}
              className="premium-card cert-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <div className="icon-tile">
                  <Award size={18} aria-hidden="true" />
                </div>

                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{cert.name}</h3>
                <p className="font-mono text-accent" style={{ fontSize: "0.75rem" }}>
                  ISSUED BY // {cert.issuer.toUpperCase()}
                </p>
              </div>

              {cert.topics && (
                <div className="cert-topics">
                  <span className="font-mono text-muted" style={{ fontSize: "0.7rem" }}>
                    SKILLSETS COVERED
                  </span>
                  <span className="badge badge-outline font-mono" style={{ width: "fit-content" }}>
                    {cert.topics}
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
