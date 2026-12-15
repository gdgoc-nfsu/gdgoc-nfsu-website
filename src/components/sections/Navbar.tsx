import { MdClose, MdMenu } from "react-icons/md";
import { getSite } from "@/lib/content";
import { features, featureNavLinks } from "@/config/features";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

// Links to other sites (e.g. the CTF writeups site) open in a new tab.
const external = (href: string) =>
  /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

export async function Navbar() {
  const site = await getSite();
  const links = [
    ...site.nav,
    ...featureNavLinks.filter((l) => features[l.feature]).map(({ label, href }) => ({ label, href })),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl transition-shadow duration-300">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label={`${site.shortName} home`}>
          <Logo shortName={site.shortName} university={site.university} />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} {...external(l.href)} className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-overlay/5 hover:text-ink">
              {l.label}
            </a>
          ))}
          <ThemeToggle className="ml-2" />
          <Button href={site.hero.primaryCta.href} size="sm" className="ml-2">
            Join us
          </Button>
        </nav>

        {/* Mobile menu: native <details>, works without JavaScript */}
        <div className="flex items-center gap-1 md:hidden">
        <ThemeToggle />
        <details className="group" data-mobile-menu>
          <summary aria-label="Open menu" className="flex size-11 cursor-pointer items-center justify-center rounded-full text-2xl text-ink hover:bg-overlay/5">
            <MdMenu className="group-open:hidden" aria-hidden="true" />
            <MdClose className="hidden group-open:block" aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile" className="absolute inset-x-0 top-16 border-b border-line bg-bg/95 px-5 pb-6 pt-2 shadow-2xl backdrop-blur-xl">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...external(l.href)} className="block border-b border-line py-3.5 text-base text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href={site.hero.primaryCta.href} className="mt-5 w-full">
              Join us
            </Button>
          </nav>
        </details>
        </div>
      </Container>
    </header>
  );
}
