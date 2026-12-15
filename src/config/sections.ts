/**
 * Landing page layout. Reorder, remove or add sections here. Each entry maps
 * to a self-contained component in `src/components/sections`.
 */
import type { ComponentType } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Events } from "@/components/sections/Events";
import { Projects } from "@/components/sections/Projects";
import { Team } from "@/components/sections/Team";
import { Faq } from "@/components/sections/Faq";

export interface SectionConfig {
  id: string;
  enabled: boolean;
  Component: ComponentType;
}

export const sections: SectionConfig[] = [
  { id: "hero", enabled: true, Component: Hero },
  { id: "about", enabled: true, Component: About },
  { id: "events", enabled: true, Component: Events },
  { id: "projects", enabled: true, Component: Projects },
  { id: "team", enabled: true, Component: Team },
  { id: "faq", enabled: true, Component: Faq },
];
