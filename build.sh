#!/usr/bin/env bash
set -euo pipefail

# Build pacs008 with the latest Static Site Generator (ssg) release
SERVE=0
[[ "${1:-}" == "--serve" ]] && SERVE=1

# Always build from an empty output directory.
#
# CI and every production deploy build from a fresh checkout, so public/ never
# exists there. Building locally on top of a previous public/ meant local runs
# exercised a code path production never takes — which is how an empty
# sitemap.xml shipped: ssg derives it from cache in public/.meta and
# public/.ssg-cache, so it looked correct locally and came out empty in CI.
#
# Removing the cache is also 5x faster (about 12s versus 57s): reconciling the
# cache across 680 pages costs more than regenerating them.
echo "Removing previous output for a clean build..."
rm -rf public

echo "Preparing build content..."

# Synchronize canonical manifest facts
node scripts/generate-manifest-facts.mjs

# Regenerate the schema manifest from the schemas actually present
node scripts/generate-schema-manifest.mjs

# Generate the Trust Centre from the canonical registries
node scripts/generate-trust-page.mjs

# Regenerate locale content
node scripts/generate-locales.mjs

# Write the workbench page for English and every locale
node scripts/generate-live-pages.mjs

# Create a temporary copy of docs directory for ssg compilation
rm -rf docs_build
mkdir -p docs_build
cp -R docs/* docs_build/

# Strip non-content files or subdirectories from content directory
rm -rf docs_build/public
find docs_build -name 'README.md' -delete
rm -f docs_build/WEBSITE-RUNBOOK.md

# Patch ssg frontmatter on docs_build
node scripts/patch-ssg-frontmatter.mjs docs_build

# Run ssg static site generator
echo "Compiling site with $(ssg --version)..."
ssg build -c docs_build -t _layouts -o public -f config.toml

# Repair escaped head metas & body HTML fragments emitted by ssg
node scripts/fix-ssg-html.mjs

# Keep every URL published before the localised slugs landed resolving.
# Must run after fix-ssg-html: the stubs are not pages and must not be given
# hreflang annotations or have their links rewritten.
node scripts/generate-redirects.mjs

# Rebuild sitemap.xml from the pages that actually shipped.
# ssg's own sitemap depends on cache state from a previous build and comes out
# empty on a cold build, which is what CI and every deploy do.
node scripts/generate-sitemap.mjs

# Copy static assets to output directory
if [ -d static ]; then
  cp -R static/* public/ 2>/dev/null || true
fi

# Fixes ssg does not make: nested copies, the 404 page, security.txt
node scripts/post-build.mjs

# Clean up temporary build directory
rm -rf docs_build

# Verify every shipped script actually parses. A truncated bundle is invisible
# to every other check: valid HTML, right content type, plausible size.
node scripts/check-scripts.mjs

# Verify every internal link, canonical, hreflang and sitemap URL resolves
node scripts/check-links.mjs

# Verify the built tree holds exactly the pages it should, no more and no less
node scripts/check-page-coverage.mjs

# Fail if any generated artefact came out degenerate
node scripts/check-build-artifacts.mjs

echo "Site successfully built with ssg."

if (( SERVE )); then
  echo "Serving site on http://127.0.0.1:8000 ..."
  exec python3 -m http.server 8000 --directory public --bind 127.0.0.1
fi
