import React from "react";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
  align = "left",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`section-header-container ${
        isCenter ? "align-center" : "align-left"
      }`}
    >
      <span className="section-eyebrow">
        <span>{number}</span>
        <span aria-hidden="true">/</span>
        <span>SECTION</span>
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
