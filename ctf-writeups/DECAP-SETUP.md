# Contributor editor (Decap CMS)

Contributors write write-ups at `http://34.75.237.100/ctf-writeups/admin/`, signed in with GitHub. Saving opens a pull request; "Ready" merges it, and the site is rebuilt.

## Settings that must match your setup
- `public/admin/config.yml`: `repo` and `branch` (the GitHub repo that holds this project), `base_url` (the VM address, no path), `site_url` and `display_url`.
- `src/config/site.ts`: `siteUrl` is the VM address. The write-ups section is mounted at `/ctf-writeups` (`src/config/base.ts`).
- Decap paths are relative to the repository root. If this folder is not at the root of the repo, `folder` in `config.yml` must include its parent folders.

## Sign-in
Sign-in goes through the small helper in `oauth-proxy/` on the VM. Its README explains the GitHub OAuth app, `.env`, systemd and nginx setup. Anyone with Write access to the repo can sign in; everyone else is refused.

## Local test without GitHub
Terminal 1: `cd ctf-writeups && npx decap-server`
Terminal 2: `npm run dev`, then open `http://localhost:4321/ctf-writeups/admin/`.

## Good to know
- New categories and tags must be added to `src/config/taxonomy.ts` and to the dropdowns in `config.yml`.
- Posts default to Draft. Untick Draft only after the CTF ends, because flags and solutions are public once live. Drafts are hidden from the site but are still files in the repo, so keep the repo private until the CTF is over.
