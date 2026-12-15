import type { IconType } from "react-icons";
import {
  FaDiscord,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaEnvelope,
  FaCode,
} from "react-icons/fa6";
import type { SocialLink, SocialPlatform } from "@/types/content";

const icons: Record<SocialPlatform, IconType> = {
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  github: FaGithub,
  youtube: FaYoutube,
  discord: FaDiscord,
  email: FaEnvelope,
  website: FaGlobe,
  gdg: FaCode,
};

export function SocialLinks({ links, size = "md" }: { links: SocialLink[]; size?: "sm" | "md" }) {
  const box = size === "sm" ? "size-8 text-sm" : "size-10 text-base";
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => {
        const Icon = icons[l.platform];
        return (
          <li key={l.platform + l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label ?? l.platform}
              className={`flex items-center justify-center rounded-full bg-overlay/5 text-ink-soft ring-1 ring-line transition-colors hover:bg-blue-tint hover:text-google-blue hover:ring-google-blue/50 ${box}`}
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
