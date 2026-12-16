import React from "react";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  eyebrowLabel?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
  align = "left",
  eyebrowLabel,
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`section-header-container ${
        isCenter ? "align-center" : "align-left"
      }`}
    >
      <div className="section-eyebrow">
        <span className="section-eyebrow-num">{number}</span>
        <span className="section-eyebrow-slash" aria-hidden="true">//</span>
        <span className="section-eyebrow-label">{eyebrowLabel ?? "Overview"}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
