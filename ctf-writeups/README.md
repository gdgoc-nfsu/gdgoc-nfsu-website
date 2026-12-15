# GDG on Campus: CTF Write-ups

The CTF write-ups section of the GDG on Campus website. Built with Astro and served from `/ctf-writeups/` next to the main landing page.

## Run it

```bash
cd ctf-writeups
npm install
npm run dev      # http://localhost:4321/ctf-writeups/
npm run build    # static files in dist/
```

Needs Node.js 22.23.4 or newer.

## Where things live

| What | Where |
|---|---|
| Write-ups | `src/content/blog/<slug>/index.md` (images next to the post) |
| Site name, URL, nav | `src/config/site.ts` |
| Home page text | `src/config/home.ts` |
| Categories and tags | `src/config/taxonomy.ts` |
| Editor (CMS) config | `public/admin/config.yml` |

A category or tag must exist in `taxonomy.ts` (and in `config.yml`) before a post can use it.

## Publishing write-ups

Contributors sign in at `/ctf-writeups/admin/` with GitHub. See `DECAP-SETUP.md`.

## Licence

Based on the MIT-licensed Quiet Pages theme by Andrei Alba. See `LICENSE`.
