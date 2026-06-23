"use client";

import "./home-flow.css";
import type { ReactNode } from "react";
import HomeFlowAmbient from "./HomeFlowAmbient";

export default function HomeFlow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className ? `home-flow ${className}` : "home-flow"}>
      <HomeFlowAmbient />
      {children}
    </div>
  );
}
