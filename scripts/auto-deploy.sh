#!/usr/bin/env bash
# Pull new commits from GitHub and rebuild the site when the commit changed.
set -euo pipefail

cd "$(dirname "$0")/.."
BRANCH=main
STAMP=.last-deployed

# Don't run two deploys at once
exec 9>/tmp/gdg-auto-deploy.lock
flock -n 9 || exit 0

git fetch --quiet origin "$BRANCH"
git pull --ff-only --quiet origin "$BRANCH"

NOW="$(git rev-parse HEAD)"

# Already built from this commit: nothing to do
if [ -f "$STAMP" ] && [ "$(cat "$STAMP")" = "$NOW" ]; then
  exit 0
fi

echo "$(date '+%F %T') deploying $NOW"
docker compose up --build -d
echo "$NOW" > "$STAMP"
echo "$(date '+%F %T') deploy finished"
