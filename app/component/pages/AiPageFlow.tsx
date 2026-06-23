"use client";

import type { ReactNode } from "react";
import HomeFlow from "@/app/component/home/HomeFlow";
import "./ai-page-flow.css";

export default function AiPageFlow({ children }: { children: ReactNode }) {
  return <HomeFlow className="ai-page-flow">{children}</HomeFlow>;
}
