#!/usr/bin/env bash
# Adds phetsims repositories to this snapshot (e.g. a new simulation and any libraries it needs).
#
# Usage:
#   scripts/add-repos.sh <repo> [repo ...]
#
# For each repo, the latest commit on main that still contains code is used: commits that only leave a README/doc
# behind (the "Sunset polyrepo" commits made when the polyrepos were archived) are skipped. The files are exported
# with `git archive` (byte-identical to upstream, no nested .git) into a top-level folder of the same name, and the
# repo/SHA/date line is printed so it can be added to the table in README.md.
#
# After adding a simulation, build it with scripts/build-sims.sh <sim>. If the build reports a missing
# '../<repo>/...' import, add that repo too.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

for repo in "$@"; do
  if [ -e "$ROOT/$repo" ]; then
    echo "skip $repo (already present)"
    continue
  fi
  git clone -q --filter=blob:none --no-checkout "https://github.com/phetsims/$repo.git" "$TMP/$repo"
  sha=""
  for c in $(git -C "$TMP/$repo" rev-list --max-count=20 origin/main); do
    n=$(git -C "$TMP/$repo" ls-tree --name-only "$c" | { grep -v -E '^(README.md|doc|LICENSE|\.github|\.gitignore)$' || true; } | wc -l)
    if [ "$n" -gt 0 ]; then sha=$c; break; fi
  done
  if [ -z "$sha" ]; then
    echo "ERROR: no commit with code found in the last 20 commits of $repo" >&2
    exit 1
  fi
  mkdir -p "$ROOT/$repo"
  git -C "$TMP/$repo" -c core.autocrlf=false archive "$sha" | tar -x -C "$ROOT/$repo"
  echo "$repo $sha $(git -C "$TMP/$repo" log -1 --format=%cs "$sha")"
done
