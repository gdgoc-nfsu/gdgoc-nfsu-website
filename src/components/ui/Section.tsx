import type { ReactNode } from "react";
import { Container } from "./Container";
import { BrandDots } from "./BrandDots";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  tone?: "base" | "raised";
  children: ReactNode;
}

/** Standard section wrapper: anchor id, spacing, heading block. */
export function Section({ id, eyebrow, title, description, tone = "base", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-28 ${tone === "raised" ? "border-y border-line bg-surface/45" : "bg-transparent"}`}
    >
      <Container>
        {(eyebrow || title) && (
          <header data-reveal className="mb-12 max-w-2xl sm:mb-16">
            {eyebrow && (
              <p className="mb-4 flex items-center gap-3 text-sm font-medium text-ink-soft">
                <BrandDots />
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-4xl font-medium tracking-tight text-balance sm:text-5xl">{title}</h2>}
            {description && <p className="mt-5 text-lg text-ink-soft">{description}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
