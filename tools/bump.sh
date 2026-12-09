#!/bin/sh
# Bump the version so browsers and installed iPads load the new files: run after every change.
cd "$(dirname "$0")/.." || exit 1
old=$(sed -n "s/^const VERSION = 'man-places-\([0-9]*\)';/\1/p" sw.js)
new=$((old + 1))
sed -i '' "s/man-places-$old'/man-places-$new'/; s/?v=$old'/?v=$new'/g" sw.js
sed -i '' "s/?v=$old\"/?v=$new\"/g" index.html
echo "version $old -> $new"
