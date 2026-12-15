import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

/** Dark/light switch. Behaviour lives in lib/client-scripts.ts (works on a static export). */
export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      className={`theme-toggle flex size-11 items-center justify-center rounded-full text-xl text-ink-soft ring-1 ring-line transition-all hover:rotate-12 hover:bg-overlay/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue ${className}`}
    >
      <MdOutlineDarkMode className="icon-moon" aria-hidden="true" />
      <MdOutlineLightMode className="icon-sun text-google-yellow" aria-hidden="true" />
    </button>
  );
}
