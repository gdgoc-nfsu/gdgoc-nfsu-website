/**
 * Feature flags for planned add-ons. Flip a flag to `true` once the feature
 * is built; the nav and footer pick it up automatically.
 *
 * - newsletter:   src/features/newsletter (signup form shown in the footer)
 * - blog:         add src/app/blog/page.tsx + src/content/blog/*.md(x)
 * - memberPortal: add src/app/portal/* (needs a server: remove `output: "export"`)
 */
export const features = {
  newsletter: false,
  blog: false,
  memberPortal: false,
} as const;

export type FeatureKey = keyof typeof features;

/** Extra nav links that appear only when their feature is on. */
export const featureNavLinks: { feature: FeatureKey; label: string; href: string }[] = [
  { feature: "blog", label: "Blog", href: "/blog" },
  { feature: "memberPortal", label: "Members", href: "/portal" },
];
