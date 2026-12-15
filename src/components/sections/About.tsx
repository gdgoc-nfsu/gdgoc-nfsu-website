import type { IconType } from "react-icons";
import { MdOutlineBuild, MdOutlineGroups, MdOutlineInfo, MdOutlineSchool, MdOutlineTrendingUp } from "react-icons/md";
import { getAbout } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { EmptyState } from "@/components/ui/EmptyState";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { brand } from "@/components/ui/colors";

const icons: Record<string, IconType> = {
  learn: MdOutlineSchool,
  build: MdOutlineBuild,
  connect: MdOutlineGroups,
  grow: MdOutlineTrendingUp,
};

export async function About() {
  const about = await getAbout();
  const empty = !about.intro && about.pillars.length === 0;

  return (
    <Section id="about" eyebrow={about.subtitle} title={about.title} description={about.intro || undefined} tone="raised">
      {empty ? (
        <EmptyState
          icon={<MdOutlineInfo />}
          title="Our story is coming soon"
          message="We're putting together who we are and what we do. Check back shortly."
          file="src/content/about.json"
          color="blue"
        />
      ) : (
        <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((p) => {
            const Icon = icons[p.icon] ?? MdOutlineSchool;
            const c = brand[p.color];
            return (
              <li key={p.title} data-reveal>
              <div
                data-tilt="12"
                data-spotlight
                style={{ "--glow": c.hex } as React.CSSProperties}
                className="glow-card h-full rounded-3xl bg-card p-7"
              >
                {p.sample && <SampleBadge className="absolute right-4 top-4 z-10" />}
                <span className={`mb-6 flex size-12 items-center justify-center rounded-2xl text-2xl ${c.tint} ${c.text}`}>
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.description}</p>
              </div>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
