export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-overlay/5 px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-line">
      {children}
    </span>
  );
}
