export function BrandDots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex gap-1 ${className}`}>
      <span className="size-1.5 rounded-full bg-google-blue" />
      <span className="size-1.5 rounded-full bg-google-red" />
      <span className="size-1.5 rounded-full bg-google-yellow" />
      <span className="size-1.5 rounded-full bg-google-green" />
    </span>
  );
}
