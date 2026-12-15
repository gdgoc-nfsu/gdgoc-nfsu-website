import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdOutlineCode } from "react-icons/md";
import { getProjects } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { EmptyState } from "@/components/ui/EmptyState";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { brand } from "@/components/ui/colors";

export async function Projects() {
  const { title, subtitle, items } = await getProjects();

  return (
    <Section id="projects" eyebrow="Projects" title={title} description={subtitle || undefined} tone="raised">
      {items.length === 0 ? (
        <EmptyState
          icon={<MdOutlineCode />}
          title="No projects yet"
          message="Our members are building. Shipped projects will show up here."
          file="src/content/projects.json"
          color="red"
        />
      ) : (
        <div data-stagger="120" className="grid gap-5 sm:grid-cols-2">
          {items.map((p, i) => {
            const c = brand[p.color];
            return (
              <div key={p.id} data-reveal={i % 2 ? "right" : "left"}>
              <article
                data-tilt="7"
                data-spotlight
                style={{ "--glow": c.hex } as React.CSSProperties}
                className="glow-card flex h-full flex-col overflow-hidden rounded-3xl bg-card"
              >
                {p.sample && <SampleBadge className="absolute right-4 top-4 z-10" />}
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" className="aspect-[16/7] w-full object-cover" loading="lazy" />
                ) : (
                  <div aria-hidden="true" style={{ backgroundColor: `color-mix(in srgb, ${c.hex} 6%, transparent)` }} className="bg-grid relative flex aspect-[16/7] items-end overflow-hidden border-b border-line p-6">
                    <div className={`absolute -right-10 -top-10 size-48 rounded-full blur-3xl opacity-20 ${c.bg}`} />
                    <span className={`relative font-mono text-2xl font-medium ${c.text}`}>{`<${p.title.replace(/\s+/g, "")} />`}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium">{p.title}</h3>
                  <p className="mt-2 flex-1 text-ink-soft">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-4 text-sm font-medium">
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink hover:text-google-blue">
                        <FaGithub aria-hidden="true" /> Code<span className="sr-only"> for {p.title}</span>
                      </a>
                    )}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 hover:underline ${c.text}`}>
                        Live demo <MdArrowOutward aria-hidden="true" />
                        <span className="sr-only"> of {p.title}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}
