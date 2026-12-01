#!/bin/sh
# Usage: tools/set-domain.sh scmguide.github.io www.example.com
# Rewrites the site address in canonical/OG tags, JSON-LD, robots.txt, sitemap.xml, guide pages and js/siteconfig.js, and writes CNAME.
set -e
OLD="$1"; NEW="$2"; [ -n "$OLD" ] && [ -n "$NEW" ] || { echo "usage: $0 old-host new-host"; exit 1; }
cd "$(dirname "$0")/.."
FILES=$(grep -rl "$OLD" index.html robots.txt sitemap.xml guide js/siteconfig.js 2>/dev/null || true)
for f in $FILES; do sed -i "s#$OLD#$NEW#g" "$f"; done
echo "$NEW" > CNAME
echo "Updated: $FILES"; echo "CNAME -> $NEW"
