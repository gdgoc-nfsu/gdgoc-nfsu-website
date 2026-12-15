import type { ImageMetadata } from "astro";

export interface Author {
  /** What a post's `author` field refers to, and the URL: `/authors/<slug>/`. */
  slug: string;
  name: string;
  role: string;
  /** One line, shown under the author's name on articles and cards. */
  bio: string;
  /** The standfirst on the author's page. */
  longBio: string;
  /** Optional. Without it, the author's initials are shown instead. */
  avatar?: ImageMetadata;
  photoCredit?: { name: string; url: string };
}

/**
 * Add your team here. While this list is empty, the site shows no author names,
 * no author boxes and no Contributors page link.
 *
 * To add someone:
 *   1. Add an entry below.
 *   2. Add the same slug/name as an option in public/admin/config.yml (the Author field),
 *      so editors can pick them in the CMS.
 *   3. Optional photo: put it in src/assets/authors/ and import it at the top of this file.
 *
 * Example:
 *   {
 *     slug: "jane-doe",
 *     name: "Jane Doe",
 *     role: "Cybersecurity Team",
 *     bio: "Writes about forensics and OSINT.",
 *     longBio: "Jane Doe is a member of the GDG on Campus cybersecurity team.",
 *   },
 */
export const authors: Author[] = [];
