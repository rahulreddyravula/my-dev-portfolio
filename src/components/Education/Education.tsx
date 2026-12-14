import React from "react";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { educationList } from "../../data/portfolioData";

export const Education: React.FC = () => {
  return (
    <section className="portfolio-section" id="education">
      <div className="section-container">
        <SectionHeader
          number="07"
          eyebrowLabel="Academic"
          title="Education History"
          subtitle="Academic background and foundational engineering training."
        />

        <div className="education-list">
          {educationList.map((edu, idx) => (
            <motion.article
              key={`${edu.institution}-${idx}`}
              className="premium-card education-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="icon-tile">
                <GraduationCap size={20} aria-hidden="true" />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <div className="education-header">
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700 }}>{edu.degree}</h3>
                  <span
                    className="font-mono text-muted"
                    style={{ fontSize: "0.8rem", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
                  >
                    <Calendar size={12} aria-hidden="true" /> {edu.period}
                  </span>
                </div>

                <div style={{ fontSize: "0.975rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  {edu.institution}
                </div>

                <p style={{ fontSize: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <MapPin size={13} aria-hidden="true" /> {edu.location}
                </p>

                <div className="education-grade">
                  <Award size={14} aria-hidden="true" />
                  <span>{edu.grade}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
