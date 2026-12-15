import { u } from "../lib/url";

export const homeConfig = {
  hero: {
    title: "Solutions, *step by step.*",
    lead: "CTF challenges from our GDG on Campus security team, solved and explained so you can learn the technique and try it yourself.",
    primary: { label: "Read the latest" },
    secondary: { label: "Browse categories", href: u("/categories/") },
  },
  latest: {
    title: "More write-ups",
    count: 6,
  },
  sections: {
    title: "Explore by category",
    lead: "From web exploitation to digital forensics, explore the techniques and solutions behind each challenge.",
  },
};
