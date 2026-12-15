import { MdAdd, MdOutlineHelpOutline } from "react-icons/md";
import { getFaq, getSite } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { EmptyState } from "@/components/ui/EmptyState";
import { SampleBadge } from "@/components/ui/SampleBadge";

export async function Faq() {
  const [{ title, subtitle, items }, site] = await Promise.all([getFaq(), getSite()]);

  return (
    <Section id="faq" eyebrow={subtitle} title={title} tone="raised">
      {items.length === 0 ? (
        <EmptyState
          icon={<MdOutlineHelpOutline />}
          title="Questions and answers coming soon"
          message="We're collecting the questions students ask most."
          file="src/content/faq.json"
          color="blue"
        />
      ) : (
        <div className={`grid gap-10 ${site.email ? "lg:grid-cols-[2fr_1fr]" : ""}`}>
          <div data-reveal className="divide-y divide-line overflow-hidden rounded-3xl bg-card ring-1 ring-line">
            {items.map((f) => (
              <details key={f.question} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-medium transition-colors hover:bg-overlay/[0.03] group-open:text-google-blue">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {f.question}
                    {f.sample && <SampleBadge />}
                  </span>
                  <MdAdd aria-hidden="true" className="faq-icon shrink-0 text-2xl text-google-blue transition-transform" />
                </summary>
                <p className="px-6 pb-6 text-ink-soft">{f.answer}</p>
              </details>
            ))}
          </div>
          {site.email && (
            <aside data-reveal="right" className="relative h-fit overflow-hidden rounded-3xl bg-blue-tint p-6 ring-1 ring-google-blue/30">
              <h3 className="text-lg font-medium">Still have questions?</h3>
              <p className="mt-2 text-ink-soft">Drop us an email and someone from the team will get back to you.</p>
              <a href={`mailto:${site.email}`} className="mt-4 inline-block font-medium text-google-blue hover:underline">
                {site.email}
              </a>
            </aside>
          )}
        </div>
      )}
    </Section>
  );
}
