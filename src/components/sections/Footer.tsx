import { getSite } from "@/lib/content";
import { features } from "@/config/features";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialIcon";
import { NewsletterSignup } from "@/features/newsletter/NewsletterSignup";

export async function Footer() {
  const site = await getSite();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      {/* Closing call to action */}
      <Container className="relative py-20 text-center sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-3xl rounded-full bg-gradient-to-r from-google-blue via-google-red to-google-green opacity-20 blur-[100px]" />
        <h2 data-reveal="zoom" className="relative text-4xl font-medium tracking-tight text-balance sm:text-6xl">
          Ready to <span className="text-brand-gradient">build with us?</span>
        </h2>
        <div data-reveal className="relative mt-8 flex justify-center">
          <Button href={site.hero.primaryCta.href}>{site.hero.primaryCta.label}</Button>
        </div>
      </Container>

      <div aria-hidden="true" className="flex h-1">
        <span className="flex-1 bg-google-blue" />
        <span className="flex-1 bg-google-red" />
        <span className="flex-1 bg-google-yellow" />
        <span className="flex-1 bg-google-green" />
      </div>

      <div className="bg-surface/60 backdrop-blur-sm">
        <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo shortName={site.shortName} university={site.university} />
            {site.footer.blurb && <p className="mt-4 max-w-sm text-sm text-ink-soft">{site.footer.blurb}</p>}
            {site.socials.length > 0 && (
              <div className="mt-6">
                <SocialLinks links={site.socials} />
              </div>
            )}
            {features.newsletter && (
              <div className="mt-8">
                <NewsletterSignup />
              </div>
            )}
          </div>
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-ink-soft">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-ink transition-colors hover:text-google-blue"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
        <div className="border-t border-line">
          <Container className="flex flex-col gap-2 py-6 text-xs text-ink-soft sm:flex-row sm:justify-between">
            <p>
              © {year} {site.shortName}
              {site.city && <> · {site.city}</>}
            </p>
            {site.footer.disclaimer && <p className="max-w-xl sm:text-right">{site.footer.disclaimer}</p>}
          </Container>
        </div>
      </div>
    </footer>
  );
}
