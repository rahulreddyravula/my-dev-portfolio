import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";
import { skillCategories } from "../../data/portfolioData";

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(skillCategories[0].category);

  const activeSkills =
    skillCategories.find((cat) => cat.category === activeCategory)?.skills ?? [];

  return (
    <section className="portfolio-section" id="skills">
      <div className="section-container">
        <SectionHeader
          number="02"
          title="Technical Skillsets & Stacks"
          subtitle="Modern tools and languages I specialize in to build high-performance applications."
        />

        <div className="premium-card static-card skills-panel">
          <div
            className="skills-tab-buttons"
            role="tablist"
            aria-label="Technical skill categories"
          >
            {skillCategories.map((cat) => {
              const isActive = activeCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`skills-panel-${cat.category}`}
                  id={`skills-tab-${cat.category}`}
                  className={`skills-tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat.category)}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>

          <div
            className="skills-tab-panel"
            role="tabpanel"
            id={`skills-panel-${activeCategory}`}
            aria-labelledby={`skills-tab-${activeCategory}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="skills-tab-content"
              >
                {activeSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22, delay: index * 0.025 }}
                    className="skill-chip-card"
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
