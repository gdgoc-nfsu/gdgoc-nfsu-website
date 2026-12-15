# GDG on Campus: Chapter Landing Page

A fast, responsive, mobile-first landing page for a Google Developer Groups on Campus chapter.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4** and exported as static files for hosting on Render.

Sections: Hero, About / What We Do, Events (Upcoming & Past), Projects, Team, FAQ, Footer / Socials.

## Repository

The source code is maintained in:

- GitHub repository: https://github.com/dragongirl22/gdg
- Application directory inside the repository: `GDG-Landing_page/`
- Live website: https://gdg-9lff.onrender.com

> Run the commands below from the `GDG-Landing_page` application directory.

## Quick start

You need **Node.js 20.9 or newer** (the LTS version is best) and **Git**.

### Windows (PowerShell)

1. Install Node.js and Git (skip any you already have), then close and reopen PowerShell:

   ```powershell
   winget install OpenJS.NodeJS.LTS
   winget install Git.Git
   ```

   No `winget`? Download the installers from https://nodejs.org and https://git-scm.com instead.

2. Check they work:

   ```powershell
   node -v
   npm -v
   git --version
   ```

3. Clone the current repository and enter the application directory:

   ```powershell
   git clone https://github.com/dragongirl22/gdg.git
   cd gdg\GDG-Landing_page
   npm install
   ```

4. Start the development server, then open http://localhost:3000 in your browser (press `Ctrl + C` to stop):

   ```powershell
   npm run dev
   ```

5. Build the production site (outputs static files to the `out` folder):

   ```powershell
   npm run build
   ```

   To preview the static export locally:

   ```powershell
   npx serve out
   ```

### macOS / Linux

```bash
git clone https://github.com/dragongirl22/gdg.git
cd gdg/GDG-Landing_page
npm install
npm run dev       # http://localhost:3000
npm run build     # creates the static site in ./out
npx serve out     # optional local preview
```

## Working with Git and collaborating

Do not delete and re-upload the repository whenever the website changes. Clone it once, make edits locally, and push commits.

Typical workflow:

```bash
git pull origin main
# Make and test your changes
git add .
git commit -m "Describe your change"
git push origin main
```

If you and another contributor are working at the same time, pull the latest changes before starting. For larger changes, use a feature branch and open a pull request.

Render can automatically build and deploy new commits pushed to its connected branch when Auto-Deploy is enabled.

## Editing content

The site currently uses JSON files for its content. Each sample entry is marked with `"sample": true` so it shows a yellow **Sample** label. Replace sample entries with real entries and remove the `sample` flag. If a section's list is empty, it shows a "coming soon" state instead.

Clean copies of the content formats are in `content-examples/`.

All text currently lives in `src/content/*.json`:

| File | What it controls |
|---|---|
| `site.json` | Chapter name, college, navigation, hero text and stats, socials, footer |
| `about.json` | "What we do" introduction and the four pillars |
| `events.json` | All events. Upcoming vs past is decided by date automatically |
| `projects.json` | Project cards (tags, repository link, live demo, optional image) |
| `team.json` | Team groups and members (add `"photo": "/team/name.jpg"` and put the image in `public/team/`) |
| `faq.json` | Questions and answers |

For events, use ISO dates with timezone, e.g. `"2027-01-23T10:00:00+05:30"`. Because the site is statically generated, rebuild after an event ends (or schedule a rebuild) to move it into "Past events".

## Project structure

```text
GDG-Landing_page/
  src/
    app/                 layout, navigation, footer, fonts, SEO and home page
    components/
      ui/                reusable building blocks
      sections/          one component per landing page section
    config/
      sections.ts        order and on/off switch for each section
      features.ts        feature flags for Newsletter, Blog, Member Portal
    content/              JSON content
    features/             planned add-ons
    lib/content.ts        central content access layer
    types/content.ts      shared content types
  public/
  content-examples/
  next.config.ts
  package.json
```

## Brand

Dark theme. Colors are defined once as Tailwind theme tokens in `src/app/globals.css` (Google Blue `#4285F4`, Red `#EA4335`, Yellow `#FBBC04`, Green `#34A853` on a near-black base). Change `--color-bg`, `--color-surface` and `--color-card` there to adjust the darkness.

Typography is Google Sans via `next/font`. Replace the placeholder bracket mark in `src/components/ui/Logo.tsx` with the official chapter logo from your GDG on Campus brand kit.

## Theme and animations

- **Dark / light mode**: the sun/moon button in the navbar switches themes and remembers the choice (`localStorage`). Dark is the default. Both palettes are the `--t-*` variables at the top of `src/app/globals.css`.
- **Motion** (vanilla JS in `src/lib/client-scripts.ts`):
  - `data-reveal` (`""`, `"left"`, `"right"`, `"zoom"`) fades an element in when it scrolls into view; `data-stagger` on a parent staggers its revealed children.
  - `data-spotlight` adds a cursor-following glow inside an element.
  - The hero has a word-by-word headline entrance, floating logo and parallax on scroll.
  - A Google-colored scroll progress bar sits at the top of the page.
  - A subtle radial glow follows the pointer across the page (`.page-bg-spotlight`).
  - Cards with `data-tilt="N"` tilt up to N degrees toward the cursor, lift, show a glare and a coloured shadow, and spring back on leave.
- Everything respects `prefers-reduced-motion`, and the page stays fully readable without JavaScript.

## Planned CTF write-ups CMS

The planned CMS will let authorized cybersecurity team members create and publish CTF write-ups without manually editing the website source code.

The intended setup is:

- **Decap CMS** for the editor interface.
- **GitHub** as the content backend, storing write-ups in the repository.
- **Next.js static generation** to render published write-ups into website pages.
- **Render** to build and deploy the site after CMS changes are committed.

The publishing workflow is intended to be **direct publishing**: authorized members with the required GitHub repository access can publish immediately. No editorial-review workflow is planned at this stage.

CMS integration and authentication are not configured yet. The CMS instructions will be added here after the integration has been implemented and tested.

## Adding features later

- **Newsletter**: set `features.newsletter = true` in `src/config/features.ts` and point `NewsletterSignup`'s `action` at your provider (Buttondown, Mailchimp, Google Form, Firebase).
- **Blog**: add `src/app/blog/page.tsx` and `src/app/blog/[slug]/page.tsx`, keep posts in `src/content/blog/`, add a `getPosts()` to `lib/content.ts`, then set `features.blog = true` (the nav link appears automatically).
- **Member Portal**: add routes under `src/app/portal/`, add authentication (Firebase Auth / NextAuth), remove `output: "export"` from `next.config.ts` and deploy to a Node host. Set `features.memberPortal = true`.
- **Headless CMS**: the central content access layer is `src/lib/content.ts`; it is intended to keep content-loading logic separate from the page components.
- **New section**: create a component in `src/components/sections/` using the shared `<Section>` component, then add it to `src/config/sections.ts`.

## Deploying to Render

The application is hosted as a **Render Static Site**.

Expected settings for the current repository layout:

| Render setting | Value |
|---|---|
| Repository | `https://github.com/dragongirl22/gdg` |
| Root Directory | `GDG-Landing_page` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `out` |
| Branch | `main` (if this is the branch connected in Render) |

Enable **Auto-Deploy** in the Render service settings to deploy automatically when new commits are pushed to the connected branch.

The live site currently uses the Render-provided address:

https://gdg-9lff.onrender.com

## Using a custom domain later

When the college provides a permanent domain, it can be connected to the existing Render service through Render's custom-domain settings and the DNS records required by Render.

A domain change does not require moving the source code or rebuilding the project in another framework. The GitHub repository, Next.js application and Render deployment can remain as they are. Update any hard-coded canonical URLs, metadata, OAuth callback URLs or other domain-dependent configuration when the permanent domain is introduced.


## CTF write-ups (merged into this site)

The CTF write-ups blog (Astro) lives in `ctf-writeups/` and is published at **`/ctf-writeups/`** on the same host as the landing page, so no external redirect is needed.

- `npm run build` builds the landing page (`next build`), builds the CTF site (`ctf-writeups/dist`) and copies it to `out/ctf-writeups/`. Deploy `out/` as one static site.
- `npm run dev` starts the landing page (http://localhost:3000) and the CTF site together; `/ctf-writeups/` on port 3000 is proxied to the CTF dev server (reload manually, no hot-reload across the proxy). `npm run dev:ctf` / `npm run dev:landing` run one of them alone.
- The mount path is set once in `ctf-writeups/src/config/base.ts`. Links inside the CTF site go through `u()` in `ctf-writeups/src/lib/url.ts`, so add new links as `u("/path/")`.
- The team login / editor is at `/ctf-writeups/admin/`. See `ctf-writeups/DECAP-SETUP.md`.
