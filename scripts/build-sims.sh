#!/usr/bin/env bash
# Builds the simulations in this snapshot with the adapted-from-phet brand, English only.
#
# Usage (from anywhere):
#   scripts/build-sims.sh [--install] [--out=DIR] [sim ...]
#
#   --install   run `npm ci` in perennial-alias and chipper first (needed once)
#   --out=DIR   where to copy the single-file HTML builds (default: dist/)
#   sim ...     sims to build (default: all sims listed below)
#
# This runs the same task that `grunt build` runs in a PhET checkout
# (chipper/js/grunt/tasks/build.ts, executed with perennial-alias's tsx), with
# --brands=adapted-from-phet --locales=en. The repository root must be a git
# repository with at least one commit, because the build records `git rev-parse HEAD`.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/dist"
INSTALL=0
SIMS=()
for arg in "$@"; do
  case "$arg" in
    --install) INSTALL=1 ;;
    --out=*) OUT="${arg#--out=}" ;;
    *) SIMS+=("$arg") ;;
  esac
done
if [ ${#SIMS[@]} -eq 0 ]; then
  SIMS=(
    collision-lab
    balloons-and-static-electricity
    charges-and-fields
    circuit-construction-kit-dc
    resistance-in-a-wire
    rutherford-scattering
    build-an-atom
    alpha-decay
    balancing-act
    bending-light
    blackbody-spectrum
    density
    energy-forms-and-changes
    energy-skate-park-basics
    faradays-law
    forces-and-motion-basics
    gases-intro
    generator
    geometric-optics
    gravity-and-orbits
    hookes-law
    keplers-laws
    magnet-and-compass
    magnets-and-electromagnets
    masses-and-springs
    sound-waves
    states-of-matter-basics
    under-pressure
    vector-addition
    wave-interference
    wave-on-a-string
  )
fi

if [ "$INSTALL" -eq 1 ]; then
  (cd "$ROOT/perennial-alias" && npm ci --no-audit --no-fund)
  (cd "$ROOT/chipper" && npm ci --no-audit --no-fund)
fi

TSX="$ROOT/perennial-alias/node_modules/.bin/tsx"
[ -x "$TSX" ] || { echo "tsx not found; run with --install first" >&2; exit 1; }

mkdir -p "$OUT"
for sim in "${SIMS[@]}"; do
  echo "=== Building $sim"
  (cd "$ROOT/$sim" && "$TSX" ../chipper/js/grunt/tasks/build.ts --brands=adapted-from-phet --locales=en)
  cp "$ROOT/$sim/build/adapted-from-phet/${sim}_all_adapted-from-phet.html" "$OUT/$sim.html"
  echo "    -> $OUT/$sim.html ($(wc -c < "$OUT/$sim.html") bytes)"
done
