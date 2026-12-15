/**
 * Content types. Every section reads data shaped like this, whether it comes
 * from the JSON files in `src/content` or, later, from a headless CMS.
 */

export type BrandColor = "blue" | "red" | "yellow" | "green";

export type SocialPlatform =
  | "instagram"
  | "linkedin"
  | "x"
  | "github"
  | "youtube"
  | "discord"
  | "email"
  | "website"
  | "gdg";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteContent {
  chapterName: string; // e.g. "GDG on Campus XYZ Institute of Technology"
  shortName: string; // e.g. "GDGoC XYZIT"
  university: string;
  city: string;
  tagline: string;
  description: string;
  communityUrl: string; // gdg.community.dev chapter page
  email: string;
  nav: NavLink[];
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    stats: { label: string; value: string }[];
  };
  socials: SocialLink[];
  footer: {
    blurb: string;
    columns: { title: string; links: NavLink[] }[];
    disclaimer: string;
  };
}

export interface AboutContent {
  title: string;
  subtitle: string;
  intro: string;
  pillars: { title: string; description: string; icon: string; color: BrandColor; sample?: boolean }[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO 8601, e.g. "2027-01-18T10:00:00+05:30"
  endDate?: string;
  type: string; // Workshop, Study Jam, Hackathon, Talk...
  mode: "In person" | "Online" | "Hybrid";
  venue: string;
  description: string;
  registrationUrl?: string;
  recapUrl?: string;
  image?: string;
  tags?: string[];
  /** Placeholder entry: shows a "Sample" label. Remove when you add real content. */
  sample?: boolean;
}

export interface EventsContent {
  title: string;
  subtitle: string;
  items: EventItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  color: BrandColor;
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  sample?: boolean;
}

export interface ProjectsContent {
  title: string;
  subtitle: string;
  items: ProjectItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: string; // path under /public, e.g. "/team/jane.jpg"
  socials?: SocialLink[];
  sample?: boolean;
}

export interface TeamGroup {
  name: string; // "Faculty Advisor", "Student Organizers", "Social Media"...
  /** Optional parent heading. Consecutive groups with the same category share one heading, e.g. "Core Team". */
  category?: string;
  members: TeamMember[];
}

export interface TeamContent {
  title: string;
  subtitle: string;
  groups: TeamGroup[];
}

export interface FaqContent {
  title: string;
  subtitle: string;
  items: { question: string; answer: string; sample?: boolean }[];
}
