import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-google-blue text-white shadow-[0_0_0_1px_rgb(66_133_244/0.6),0_8px_30px_-6px_rgb(66_133_244/0.7)] hover:bg-[#5a95f5] hover:shadow-[0_0_0_1px_rgb(66_133_244/0.8),0_10px_40px_-4px_rgb(66_133_244/0.9)]",
  secondary: "bg-overlay/5 text-ink ring-1 ring-overlay/15 backdrop-blur hover:bg-overlay/10 hover:ring-overlay/30",
  ghost: "text-google-blue hover:bg-blue-tint",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
}

export function Button({ href, children, variant = "primary", size = "md", className = "" }: ButtonProps) {
  const external = /^https?:\/\//.test(href);
  const sizing = size === "sm" ? "px-4 py-2 text-sm" : "px-7 py-3.5 text-base";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue ${sizing} ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
