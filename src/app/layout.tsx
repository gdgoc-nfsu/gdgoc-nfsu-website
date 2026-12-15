import type { Metadata, Viewport } from "next";
import { Google_Sans } from "next/font/google";
import site from "@/content/site.json";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { effectsScript, themeInitScript } from "@/lib/client-scripts";
import { Effects } from "@/components/Effects";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  display: "swap",
  // next/font has no fallback metrics for Google Sans; skip the adjusted fallback (silences a build warning)
  adjustFontFallback: false,
});

// Set STATIC_PREVIEW=1 to build a JS-free single-file preview: effects run from an inline script instead of React.
const staticPreview = process.env.STATIC_PREVIEW === "1";

export const metadata: Metadata = {
  title: `${site.shortName} | ${site.chapterName}`,
  description: site.description,
  openGraph: {
    title: site.shortName,
    description: site.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080c" },
    { media: "(prefers-color-scheme: light)", color: "#eceef1" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-mode="dark" className={`${googleSans.variable} bg-bg`} suppressHydrationWarning>
      <head>
        <script id="gdg-theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <div aria-hidden="true" className="scroll-progress" />
        {/* Site-wide background: faint pattern + soft spotlight that follows the pointer */}
        <div aria-hidden="true" className="page-bg">
          <div className="page-bg-pattern" />
          <div className="page-bg-spotlight" />
        </div>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {staticPreview ? <script id="gdg-effects" dangerouslySetInnerHTML={{ __html: effectsScript }} /> : <Effects />}
      </body>
    </html>
  );
}
