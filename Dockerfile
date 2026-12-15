# syntax=docker/dockerfile:1

# ---------- Base: matches .node-version (Astro needs >= 22.23.4) ----------
FROM node:22-alpine AS base
WORKDIR /app

# ---------- Dependencies (cached unless lockfiles change) ----------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY ctf-writeups/package.json ctf-writeups/package-lock.json ./ctf-writeups/
RUN cd ctf-writeups && npm ci --no-audit --no-fund

# ---------- Dev target: `docker compose --profile dev up` ----------
FROM deps AS dev
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---------- Build: Next static export + Astro CTF site merged into out/ ----------
FROM deps AS build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Needs internet: next/font downloads Google Sans at build time
RUN npm run build

# ---------- Runtime: plain nginx serving the static files ----------
FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1