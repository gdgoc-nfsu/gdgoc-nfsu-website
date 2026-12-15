import { initials } from "@/lib/format";
import type { BrandColor } from "@/types/content";
import { brand } from "./colors";

export function Avatar({ name, photo, color }: { name: string; photo?: string; color: BrandColor }) {
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt={name} className="size-28 rounded-full object-cover" loading="lazy" />;
  }
  return (
    <span aria-hidden="true" className={`flex size-28 items-center justify-center rounded-full text-3xl font-medium text-white ${brand[color].bg}`}>
      {initials(name)}
    </span>
  );
}
