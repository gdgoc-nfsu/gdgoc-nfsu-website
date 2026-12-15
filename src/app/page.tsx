import { sections } from "@/config/sections";

export default function HomePage() {
  return (
    <>
      {sections
        .filter((s) => s.enabled)
        .map(({ id, Component }) => (
          <Component key={id} />
        ))}
    </>
  );
}
