import { MdArrowOutward, MdOutlineCalendarToday, MdOutlinePlace } from "react-icons/md";
import type { BrandColor, EventItem } from "@/types/content";
import { formatEventDate } from "@/lib/format";
import { brand } from "@/components/ui/colors";
import { Tag } from "@/components/ui/Tag";
import { SampleBadge } from "@/components/ui/SampleBadge";

export function EventCard({ event, color, past = false }: { event: EventItem; color: BrandColor; past?: boolean }) {
  const d = formatEventDate(event.date);
  const c = brand[color];
  const link = past ? event.recapUrl : event.registrationUrl;

  return (
    <article
      data-tilt="10"
      data-spotlight
      style={{ "--glow": past ? "#5f6368" : c.hex } as React.CSSProperties}
      className="glow-card flex h-full flex-col rounded-3xl bg-card p-6"
    >
      {event.sample && <SampleBadge className="absolute right-4 top-4 z-10" />}
      <div className="flex items-start gap-4">
        <div className={`flex w-16 shrink-0 flex-col items-center rounded-2xl py-2 ${past ? "bg-overlay/5 text-ink-soft" : `${c.tint} ${c.text}`}`}>
          <span className="text-2xl font-medium leading-none">{d.day}</span>
          <span className="mt-1 text-xs uppercase tracking-wider">{d.month}</span>
        </div>
        <div className={`min-w-0 ${event.sample ? "pr-16" : ""}`}>
          <p className={`text-xs font-medium ${past ? "text-ink-soft" : c.text}`}>
            {event.type} · {event.mode}
          </p>
          <h3 className="mt-1 text-lg font-medium leading-snug">{event.title}</h3>
        </div>
      </div>

      <p className="mt-4 flex-1 text-ink-soft">{event.description}</p>

      <ul className="mt-4 space-y-1 text-sm text-ink-soft">
        <li className="flex items-center gap-2">
          <MdOutlineCalendarToday aria-hidden="true" /> {d.full}, {d.time}
        </li>
        <li className="flex items-center gap-2">
          <MdOutlinePlace aria-hidden="true" /> {event.venue}
        </li>
      </ul>

      {event.tags && event.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {event.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 inline-flex items-center gap-1 self-start text-sm font-medium hover:underline ${past ? "text-ink" : c.text}`}
        >
          {past ? "View recap" : "Register"} <MdArrowOutward aria-hidden="true" />
          <span className="sr-only"> for {event.title}</span>
        </a>
      )}
    </article>
  );
}
