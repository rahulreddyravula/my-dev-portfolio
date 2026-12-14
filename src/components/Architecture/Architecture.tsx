import React from "react";
import { ArrowDown, Info, Monitor, Blocks, Cpu, ArrowLeftRight, Server, Database } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "../UI/SectionHeader";

const ARCHITECTURE_STEPS = [
  {
    layer: "01",
    icon: Monitor,
    title: "User Interface (UI)",
    role: "Layout & Interactions",
    desc: "Styled structures using semantic HTML, pure CSS layout controls (CSS Grid, Flexbox), and custom responsive design parameters.",
  },
  {
    layer: "02",
    icon: Blocks,
    title: "React Components",
    role: "Component Engine",
    desc: "TypeScript-typed React functional components with custom rendering loops and modular dependency interfaces.",
  },
  {
    layer: "03",
    icon: Cpu,
    title: "State Management",
    role: "Redux Store Slices",
    desc: "Redux Toolkit central store. Stores app configuration, session keys, cart data structures, and listings caches.",
  },
  {
    layer: "04",
    icon: ArrowLeftRight,
    title: "API Integration Layer",
    role: "Axios Request Lifecycle",
    desc: "Centralized client layer. Automatic token handling, JWT renewals, CORS setups, and network error recoveries.",
  },
  {
    layer: "05",
    icon: Server,
    title: "Backend Services",
    role: "Node & Express APIs",
    desc: "Custom API servers processing credentials, sending alerts (NodeMailer), validating payloads, and mapping database tables.",
  },
  {
    layer: "06",
    icon: Database,
    title: "Database System",
    role: "MongoDB Documents",
    desc: "Persistent databases storing user hashes, catalog lists, and historical records with query validation checks.",
  },
];

export const Architecture: React.FC = () => {
  return (
    <section className="portfolio-section" id="architecture">
      <div className="section-container">
        <SectionHeader
          number="05"
          eyebrowLabel="System Design"
          title="How I Build"
          subtitle="An interactive structural map showing how data flows through a production system."
        />

        <div className="premium-card static-card">
          <div className="arch-intro">
            <Info size={18} className="text-accent" style={{ marginTop: "2px", flexShrink: 0 }} aria-hidden="true" />
            <p>
              Inspect the structural layers below to review how I modularize, secure, and transport data throughout the lifecycle of an application.
            </p>
          </div>

          <div className="arch-visual">
            {ARCHITECTURE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.title}>
                  <motion.div
                    className="arch-node"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                  >
                    <div className="arch-node-accent-bar" aria-hidden="true" />
                    <div className="arch-node-meta" style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                      <div className="icon-tile" style={{ width: "38px", height: "38px" }}>
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-muted" style={{ fontSize: "0.68rem" }}>
                          LAYER {step.layer}
                        </div>
                        <h3 className="arch-node-title">{step.title}</h3>
                        <span className="arch-node-role">{step.role.toUpperCase()}</span>
                      </div>
                    </div>
                    <p className="arch-node-desc">{step.desc}</p>
                  </motion.div>

                  {idx < ARCHITECTURE_STEPS.length - 1 && (
                    <div className="arch-arrow" aria-hidden="true">
                      <ArrowDown size={15} />
                      <span className="arch-arrow-label">DATA FLOW</span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
