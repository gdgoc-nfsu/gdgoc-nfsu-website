import { u } from "../lib/url";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink extends NavLink {
  /** A file name from `src/icons/bootstrap`, used as `social-<name>`. */
  icon: string;
}

export const siteConfig = {
  name: "GDG on Campus · CTF Write-ups",
  title: "GDG on Campus CTF Write-ups | Learn. Build. Secure.",
  description:
  "Explore cybersecurity CTF challenges, technical write-ups, walkthroughs, and solutions from the GDG community.",
  siteUrl: "http://34.75.237.100",
  language: "en",
  locale: "en_US",
  dateLocale: "en-US",
  socialImage: u("/og-image.png"),

  /** Used to estimate read time when a post has no `readingTime`. */
  wordsPerMinute: 220,

  email: "",

  /** Where "Join the chapter" buttons go, and the chapter's main site. */
  chapterUrl: "https://gdg.community.dev/",
  mainSiteUrl: "/",

  socials: [] as SocialLink[],
};

export const navigation: NavLink[] = [
  { label: "Write-ups", href: u("/blog/") },
  { label: "Categories", href: u("/categories/") },
  { label: "GDG home", href: "/" },
];

export const footerLinks: NavLink[] = [
  { label: "All write-ups", href: u("/blog/") },
  { label: "GDG home", href: "/" },
  { label: "Contributor login", href: u("/admin/") },
];
