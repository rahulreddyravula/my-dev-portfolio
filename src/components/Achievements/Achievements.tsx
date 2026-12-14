import React from "react";
import { CheckCircle2, TrendingUp, Cpu, Award } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { achievementsList } from "../../data/portfolioData";

export const Achievements: React.FC = () => {
  const getIcon = (index: number) => {
    switch (index % 4) {
      case 0:
        return <TrendingUp size={18} aria-hidden="true" />;
      case 1:
        return <Cpu size={18} aria-hidden="true" />;
      case 2:
        return <Award size={18} aria-hidden="true" />;
      default:
        return <CheckCircle2 size={18} aria-hidden="true" />;
    }
  };

  return (
    <section className="portfolio-section" id="achievements">
      <div className="section-container">
        <SectionHeader
          number="09"
          eyebrowLabel="Impact"
          title="Achievements & Metrics"
          subtitle="Key project deliveries, architectural improvements, and corporate milestones."
        />

        <div className="achievements-grid">
          {achievementsList.map((ach, idx) => (
            <motion.article
              key={idx}
              className="premium-card achievement-card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <div className="icon-tile">{getIcon(idx)}</div>
              <p className="achievement-text">{ach}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
