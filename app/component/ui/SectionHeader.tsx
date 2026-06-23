"use client";

import type { ReactNode } from "react";

interface SectionHeaderProps {
  label?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  variant?: "light" | "dark";
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "center",
  variant = "light",
}: SectionHeaderProps) {
  if (variant === "dark") {
    const alignment =
      align === "center"
        ? "flow-header text-center mx-auto"
        : "flow-header flow-header--left";

    return (
      <header className={`${alignment} mb-8`}>
        {label ? <p className="flow-eyebrow">{label}</p> : null}
        <h2 className="flow-title">{title}</h2>
        {description ? <p className="flow-description">{description}</p> : null}
      </header>
    );
  }

  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <header className={`enterprise-header max-w-3xl mb-8 ${alignment}`}>
      {label && <p className="enterprise-label">{label}</p>}
      <h2 className="enterprise-title">{title}</h2>
      {description && (
        <p className="enterprise-description mt-4">{description}</p>
      )}
    </header>
  );
}
