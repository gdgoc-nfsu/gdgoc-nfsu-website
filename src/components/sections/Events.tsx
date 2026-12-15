import { MdHistory, MdOutlineEventAvailable } from "react-icons/md";
import { getEvents, getSite } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { brandCycle } from "@/components/ui/colors";
import { EventCard } from "./EventCard";

export async function Events() {
  const [{ title, subtitle, upcoming, past }, site] = await Promise.all([getEvents(), getSite()]);
  const notify = (
    <Button href={site.communityUrl} size="sm">
      Get notified
    </Button>
  );

  return (
    <Section id="events" eyebrow="Events" title={title} description={subtitle || undefined}>
      <div data-reveal="left" className="mb-6 flex items-center gap-3">
        <span className="size-2.5 rounded-full bg-google-green shadow-[0_0_12px_2px_rgb(52_168_83/0.7)]" />
        <h3 className="text-xl font-medium">Upcoming</h3>
      </div>

      {upcoming.length > 0 ? (
        <div data-stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((e, i) => (
            <div key={e.id} data-reveal>
              <EventCard event={e} color={brandCycle[i % brandCycle.length]} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<MdOutlineEventAvailable />}
          title="No upcoming events"
          message="New workshops, study jams and hackathons are on the way. Join the chapter to hear about them first."
          file="src/content/events.json"
          color="green"
          action={notify}
        />
      )}

      <h3 data-reveal="left" className="mb-6 mt-16 text-xl font-medium">Past events</h3>
      {past.length > 0 ? (
        <div data-stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {past.map((e, i) => (
            <div key={e.id} data-reveal>
              <EventCard event={e} color={brandCycle[i % brandCycle.length]} past />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<MdHistory />}
          title="No past events"
          message="Events we've hosted will be listed here."
          color="blue"
        />
      )}
    </Section>
  );
}
