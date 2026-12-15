/** Marks placeholder content. Remove `"sample": true` from an entry in src/content to hide it. */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none inline-flex items-center rounded-full border border-dashed border-google-yellow/60 bg-yellow-tint px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-google-yellow ${className}`}
    >
      Sample
    </span>
  );
}
