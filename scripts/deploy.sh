#!/usr/bin/env bash
# Build the static export and publish it atomically to the server.
#   scripts/deploy.sh staging      -> https://brand.e3d.ai (noindex)
#   scripts/deploy.sh production   -> https://e3d.ai       (only after the e3d.ai nginx cutover)
# Each deploy uploads to releases/<timestamp>/ and flips the `current` symlink,
# so a failed upload never serves a half-written site. Rollback = flip the symlink back.
set -euo pipefail

ENV="${1:-}"
HOST="${DEPLOY_HOST:-ubuntu@3.131.8.46}"
KEY="${DEPLOY_KEY:-$HOME/spacepacket.pem}"
BASE="/var/www/e3d-brand"
cd "$(dirname "$0")/.."

case "$ENV" in
  staging)    export NEXT_PUBLIC_SITE_URL="https://brand.e3d.ai"; unset NEXT_PUBLIC_ALLOW_INDEXING; DEST="$BASE" ;;
  production) export NEXT_PUBLIC_SITE_URL="https://e3d.ai"; export NEXT_PUBLIC_ALLOW_INDEXING=1; DEST="$BASE-production" ;;
  *) echo "usage: $0 staging|production" >&2; exit 2 ;;
esac

npm run typecheck
npm test
rm -rf out .next
npm run build

REL="$DEST/releases/$(date -u +%Y%m%dT%H%M%SZ)"
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes "$HOST")
"${SSH[@]}" "mkdir -p '$REL'"
rsync -az --delete -e "ssh -i $KEY -o IdentitiesOnly=yes" out/ "$HOST:$REL/"
"${SSH[@]}" "ln -sfn '$REL' '$DEST/current.new' && mv -Tf '$DEST/current.new' '$DEST/current' && ls -1dt '$DEST'/releases/* | tail -n +6 | xargs -r rm -rf"
echo "deployed $ENV -> $REL"
