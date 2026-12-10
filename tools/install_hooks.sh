#!/bin/sh
# Installs the pre-push check (tools/pre-push) into this repo's git hooks. Run once per clone.
cd "$(dirname "$0")/.." || exit 1
hooks=$(git rev-parse --git-common-dir)/hooks
cp tools/pre-push "$hooks/pre-push" && chmod +x "$hooks/pre-push" && echo "Installed $hooks/pre-push"
