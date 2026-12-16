#!/usr/bin/env bash
# Pull new commits from GitHub and rebuild the site, but only if main changed.
set -euo pipefail

cd "$(dirname "$0")/.."
BRANCH=main

# Don't run two deploys at once
exec 9>/tmp/gdg-auto-deploy.lock
flock -n 9 || exit 0

git fetch --quiet origin "$BRANCH"

if [ "$(git rev-parse HEAD)" = "$(git rev-parse "origin/$BRANCH")" ]; then
  exit 0   # nothing new
fi

echo "$(date '+%F %T') new commits found, deploying"
git pull --ff-only origin "$BRANCH"
docker compose up --build -d
echo "$(date '+%F %T') deploy finished"
