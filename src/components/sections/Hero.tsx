import { getSite } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const statColors = ["text-google-blue", "text-google-red", "text-google-yellow", "text-google-green"];


export async function Hero() {
  const { hero, university } = await getSite();
  const words = hero.title.split(/\s+/).filter(Boolean);
  const after = 300 + (words.length + 1) * 120;

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* Dotted grid (colour comes only from the pointer ripple) */}
      <div aria-hidden="true" className="hero-parallax pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <Container className="hero-fade relative flex flex-col items-center py-20 text-center sm:py-28 lg:py-36">
        {/* Logo sits directly on the background, with a soft multi-color halo */}
        <div className="hero-in relative mb-10" style={{ "--d": "0ms" } as React.CSSProperties}>
          <div aria-hidden="true" className="logo-halo pointer-events-none absolute left-1/2 top-1/2 h-40 w-72 -translate-x-1/2 -translate-y-1/2 sm:h-56 sm:w-[26rem]" />
          <div className="bob relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/gdg-mark.svg" alt="Google Developer Groups" className="h-20 w-auto drop-shadow-[0_8px_30px_rgb(66_133_244/0.3)] sm:h-24 lg:h-28" />
          </div>
        </div>

        <p style={{ "--d": "150ms" } as React.CSSProperties} className="hero-in mb-6 inline-flex items-center rounded-full bg-overlay/5 px-4 py-1.5 text-sm text-ink-soft ring-1 ring-overlay/10 backdrop-blur">
          {hero.eyebrow}
          {university && <> · {university}</>}
        </p>

        <h1 className="max-w-4xl text-5xl font-medium leading-[1.02] tracking-tight text-balance sm:text-7xl lg:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="hero-word" style={{ "--d": `${300 + i * 120}ms` } as React.CSSProperties}>
              {w}&nbsp;
            </span>
          ))}
          <span className="hero-word" style={{ "--d": `${300 + words.length * 120}ms` } as React.CSSProperties}>
            <span className="text-brand-gradient">{hero.highlight}</span>
          </span>
        </h1>

        {hero.subtitle && <p style={{ "--d": `${after}ms` } as React.CSSProperties} className="hero-in mt-7 max-w-2xl text-lg text-ink-soft sm:text-xl">{hero.subtitle}</p>}

        <div style={{ "--d": `${after + 150}ms` } as React.CSSProperties} className="hero-in mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>

        {hero.stats.length > 0 && (
          <dl data-stagger className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-4">
            {hero.stats.map((s, i) => (
              <div key={s.label} data-reveal className="bg-card/90 px-6 py-6 backdrop-blur">
                <dd className={`text-4xl font-medium ${statColors[i % statColors.length]}`}>{s.value}</dd>
                <dt className="mt-1 text-sm text-ink-soft">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
