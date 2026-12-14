import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { experiences } from "../../data/portfolioData";

export const Experience: React.FC = () => {
  return (
    <section className="portfolio-section" id="experience">
      <div className="section-container">
        <SectionHeader
          number="03"
          title="Professional Experience"
          subtitle="A vertical timeline showing my engineering journey and corporate contributions."
        />

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${index}`}
              className="timeline-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="timeline-dot" aria-hidden="true" />

              <div className="premium-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">
                      <Briefcase size={18} className="text-accent" aria-hidden="true" />
                      <span>{exp.role}</span>
                    </h3>
                    <div className="timeline-company">{exp.company}</div>
                  </div>

                  <div className="timeline-meta">
                    <span>
                      <Calendar size={13} aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span>
                      <MapPin size={13} aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet, bIndex) => (
                    <li key={bIndex}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
