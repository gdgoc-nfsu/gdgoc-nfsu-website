export interface Term {
  slug: string;
  name: string;
}

export interface Category extends Term {
  description: string;
}

/** Order matters: the homepage and footer list sections in this order. */
export const categories = [
  {
    slug: "web-exploitation",
    name: "Web Exploitation",
    description: "Web vulnerabilities, injection attacks, authentication flaws, and exploitation techniques.",
  },
  {
    slug: "digital-forensics",
    name: "Digital Forensics",
    description: "File analysis, metadata, memory forensics, steganography, and evidence recovery.",
  },
  {
    slug: "cryptography",
    name: "Cryptography",
    description: "Ciphers, encoding, hashing, and cryptographic challenge solutions.",
  },
  {
    slug: "reverse-engineering",
    name: "Reverse Engineering",
    description: "Binary analysis, program behaviour, firmware, and reverse engineering challenges.",
  },
  {
    slug: "network-security",
    name: "Network Security",
    description: "Packet analysis, protocols, traffic investigation, and network-based challenges.",
  },
  {
    slug: "miscellaneous",
    name: "Miscellaneous",
    description: "Creative challenges and CTF solutions that do not fit another category.",
  },
 ] as const satisfies readonly Category[];

export const tags = [
  { slug: "tools", name: "Tools" },
  { slug: "ctf", name: "CTF" },
  { slug: "beginner", name: "Beginner" },
  { slug: "linux", name: "Linux" },
  { slug: "wireshark", name: "Wireshark" },
  { slug: "steganography", name: "Steganography" },
  { slug: "osint", name: "OSINT" },
  { slug: "reverse-engineering", name: "Reverse Engineering" },
  { slug: "pwn", name: "Pwn" },
  { slug: "forensics", name: "Forensics" },
  { slug: "malware-analysis", name: "Malware Analysis" },

] as const satisfies readonly Term[];

export type CategorySlug = (typeof categories)[number]["slug"];
export type TagSlug = (typeof tags)[number]["slug"];
