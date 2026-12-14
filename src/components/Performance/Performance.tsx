import React from "react";
import { EyeOff, Gauge, Minimize, Share2, Smartphone, Split, Webhook } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";

const PERFORMANCE_CARDS = [
  {
    icon: <Split size={20} aria-hidden="true" />,
    title: "Code Splitting",
    desc: "Dividing production bundles into route-specific packages using dynamic imports, ensuring pages load only the assets they require.",
  },
  {
    icon: <EyeOff size={20} aria-hidden="true" />,
    title: "Lazy Loading",
    desc: "Postponing the request and rendering of hidden components, charts, and media assets until they scroll into view.",
  },
  {
    icon: <Minimize size={20} aria-hidden="true" />,
    title: "Unnecessary Re-renders",
    desc: "Employing performance hooks (useCallback, useMemo, memo) to prevent redundant state propagation and child tree updates.",
  },
  {
    icon: <Webhook size={20} aria-hidden="true" />,
    title: "Efficient API Handling",
    desc: "Caching frequent server queries inside Redux stores and batching request states to reduce unnecessary HTTP payloads.",
  },
  {
    icon: <Share2 size={20} aria-hidden="true" />,
    title: "Reusable Components",
    desc: "Creating lightweight, dry UI components to prevent layout and style definition duplication across modules.",
  },
  {
    icon: <Smartphone size={20} aria-hidden="true" />,
    title: "Responsive Assets",
    desc: "Utilizing fluid typography rules, modern layout wrappers, and optimized assets to guarantee speed on mobile cellular networks.",
  },
];

export const Performance: React.FC = () => {
  return (
    <section className="portfolio-section" id="performance">
      <div className="section-container">
        <SectionHeader
          number="06"
          eyebrowLabel="Optimization"
          title="Built for Performance"
          subtitle="A summary of optimization strategies I apply to ensure sub-second loads and fluid UI transitions."
        />

        <div className="premium-card static-card performance-banner">
          <div className="icon-tile">
            <Gauge size={20} aria-hidden="true" />
          </div>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.35rem" }}>
              Performance is a Core UX Metric
            </h3>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
              Modern web platforms lose users for every 100ms of loading delay. I approach frontend build optimization with a structured methodology, targeting core web vitals through direct asset controls and strict execution limits.
            </p>
          </div>
        </div>

        <div className="about-grid">
          {PERFORMANCE_CARDS.map((card, idx) => (
            <motion.article
              key={card.title}
              className="premium-card capability-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <div className="icon-tile">{card.icon}</div>
              <h4 className="capability-card-title">{card.title}</h4>
              <p className="capability-card-desc">{card.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Performance;
