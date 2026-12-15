/**
 * Bracket mark in GDG colors. Replace with the official GDG on Campus logo
 * from your chapter's brand kit (drop it in /public and swap this component).
 */
export function LogoMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 36" className={className} aria-hidden="true">
      <g strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M24 6 L8 18" stroke="#ea4335" />
        <path d="M8 18 L24 30" stroke="#4285f4" />
        <path d="M40 6 L56 18" stroke="#34a853" />
        <path d="M56 18 L40 30" stroke="#fbbc04" />
      </g>
    </svg>
  );
}

/**
 * Official chapter lockup. Two files are swapped by theme:
 *  - dark theme:  /brand/gdg-logo-dark-theme.svg  (white text, transparent background)
 *  - light theme: /brand/gdg-logo-light-theme.svg (dark text; copy of the supplied file with its white
 *    background made transparent; the untouched original is gdg-logo-light-theme-original.svg)
 */
export function BrandLockup({
  className = "h-9",
  alt = "Google Developer Group",
  darkSrc = "/brand/gdg-logo-dark-theme.svg",
  lightSrc = "/brand/gdg-logo-light-theme.svg",
}: { className?: string; alt?: string; darkSrc?: string; lightSrc?: string }) {
  return (
    <span className={`relative inline-flex ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={darkSrc} alt={alt} className="logo-for-dark h-full w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={lightSrc} alt="" aria-hidden="true" className="logo-for-light h-full w-auto" />
    </span>
  );
}

export function Logo({ shortName }: { shortName: string; university?: string }) {
  return (
    <span className="flex items-center">
      <BrandLockup className="h-8 sm:h-10" alt={shortName} />
    </span>
  );
}
