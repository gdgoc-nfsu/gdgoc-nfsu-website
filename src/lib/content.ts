/**
 * Content access layer.
 *
 * Sections never import JSON directly. They call these functions, so moving
 * to a headless CMS (Sanity, Contentful, Strapi, Firestore, Notion...) only
 * means changing the bodies below to `fetch` from the CMS and returning the
 * same types. No component has to change.
 */
import type {
  AboutContent,
  EventItem,
  EventsContent,
  FaqContent,
  ProjectsContent,
  SiteContent,
  TeamContent,
} from "@/types/content";

import site from "@/content/site.json";
import about from "@/content/about.json";
import events from "@/content/events.json";
import projects from "@/content/projects.json";
import team from "@/content/team.json";
import faq from "@/content/faq.json";

export async function getSite(): Promise<SiteContent> {
  return site as SiteContent;
}

export async function getAbout(): Promise<AboutContent> {
  return about as AboutContent;
}

export async function getProjects(): Promise<ProjectsContent> {
  return projects as ProjectsContent;
}

export async function getTeam(): Promise<TeamContent> {
  return team as TeamContent;
}

export async function getFaq(): Promise<FaqContent> {
  return faq as FaqContent;
}

/**
 * Splits events into upcoming (soonest first) and past (latest first).
 * With a static export this is evaluated at build time, so rebuild the site
 * after an event ends (or on a daily schedule) to move it to "Past".
 */
export async function getEvents(now: Date = new Date()): Promise<
  Omit<EventsContent, "items"> & { upcoming: EventItem[]; past: EventItem[] }
> {
  const data = events as EventsContent;
  const end = (e: EventItem) => new Date(e.endDate ?? e.date).getTime();
  const upcoming = data.items
    .filter((e) => end(e) >= now.getTime())
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));
  const past = data.items
    .filter((e) => end(e) < now.getTime())
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return { title: data.title, subtitle: data.subtitle, upcoming, past };
}
