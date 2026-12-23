#!/usr/bin/env bash
set -euo pipefail

if [ -n "$(git status --porcelain)" ] && [ "${ALLOW_DIRTY:-}" != "1" ]; then
  echo "Working tree is dirty. Commit first, or set ALLOW_DIRTY=1." >&2
  exit 1
fi

npm run build-prod

# Hashed assets never change under the same name: cache them forever.
aws s3 sync out/_next/static/ s3://thomassimko.com/_next/static/ \
  --cache-control "public, max-age=31536000, immutable"

# Everything else (HTML, resume, icons) must revalidate so a deploy
# never serves HTML pointing at chunks that --delete removed.
aws s3 sync out/ s3://thomassimko.com --delete \
  --exclude "_next/static/*" \
  --cache-control "no-cache"

if [ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" ]; then
  aws cloudfront create-invalidation \
    --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
    --paths "/*"
fi

echo "🚀  Deployed!"
