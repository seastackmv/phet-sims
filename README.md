# phet-sims

Modernised, self-hostable builds of a few PhET Interactive Simulations, built from PhET's last public source code.

The simulations and libraries in this repository are **adapted from [PhET Interactive Simulations](https://phet.colorado.edu),
University of Colorado Boulder**. PhET created the simulations; this repository only restyles the shared user-interface
components and packages English single-file builds.

**This project is not affiliated with, sponsored by or endorsed by PhET Interactive Simulations or the University of
Colorado Boulder.** The builds use PhET's `adapted-from-phet` brand, which PhET provides for modified versions; they do
not use the `phet` brand.

## Credits

- Simulations, libraries, graphics and sounds: PhET Interactive Simulations, University of Colorado Boulder,
  https://phet.colorado.edu. The individual authors of each simulation are listed in the `credits` of its `js/<sim>-main` file,
  which are also shown in the simulation's About dialog.
- PhET's graphics and sounds are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
  ("PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0").
  Some media files have their own terms, recorded in the `license.json` file next to them.
- Third-party libraries in `sherpa/` belong to their respective authors (see `sherpa/LICENSE`).

## Simulations

| Simulation | Source folder | Build |
| --- | --- | --- |
| Collision Lab | `collision-lab` | `dist/collision-lab.html` |
| Balloons and Static Electricity | `balloons-and-static-electricity` | `dist/balloons-and-static-electricity.html` |
| Charges and Fields | `charges-and-fields` | `dist/charges-and-fields.html` |
| Circuit Construction Kit: DC | `circuit-construction-kit-dc` | `dist/circuit-construction-kit-dc.html` |
| Resistance in a Wire | `resistance-in-a-wire` | `dist/resistance-in-a-wire.html` |
| Rutherford Scattering | `rutherford-scattering` | `dist/rutherford-scattering.html` |
| Build an Atom | `build-an-atom` | `dist/build-an-atom.html` |
| Alpha Decay | `alpha-decay` | `dist/alpha-decay.html` |

Each build is a single self-contained HTML file (English only) that works offline and can be served as a static file.
Append `?screens=2` (1-based) to open a single screen directly; with a single screen the home screen is skipped.
`?homeScreen=false` skips the home screen for multi-screen simulations.

## Before and after

| Upstream (adapted-from-phet brand, unmodified) | This repository |
| --- | --- |
| ![Collision Lab before](docs/screenshots/collision-lab-before.png) | ![Collision Lab after](docs/screenshots/collision-lab-after.png) |
| ![Circuit Construction Kit: DC before](docs/screenshots/circuit-construction-kit-dc-before.png) | ![Circuit Construction Kit: DC after](docs/screenshots/circuit-construction-kit-dc-after.png) |
| ![Alpha Decay before](docs/screenshots/alpha-decay-before.png) | ![Alpha Decay after](docs/screenshots/alpha-decay-after.png) |

## Source snapshot

Each top-level folder is a [phetsims](https://github.com/phetsims) repository, laid out side by side as in a PhET
development checkout. PhET archived these repositories in 2026; the snapshot uses, for each repository, the last commit
on `main` that still contained code (commits that removed the code when the repositories were archived are skipped).
The imported files are byte-identical to these upstream commits (see the first commit of this repository); all later
changes are separate commits.

| Folder | Upstream | Commit | Date | License |
| --- | --- | --- | --- | --- |
| `alpha-decay` | [phetsims/alpha-decay](https://github.com/phetsims/alpha-decay/tree/b46611b35e8eb8bbc6dbc33d4d5c61c6b895fbf6) | `b46611b35e8eb8bbc6dbc33d4d5c61c6b895fbf6` | 2026-08-19 | GPL-3.0 |
| `assert` | [phetsims/assert](https://github.com/phetsims/assert/tree/51cb1f03d29ea7ba229d27533e544e789d5a2a31) | `51cb1f03d29ea7ba229d27533e544e789d5a2a31` | 2026-03-30 | MIT |
| `axon` | [phetsims/axon](https://github.com/phetsims/axon/tree/8d158fa9163dcb4bc1635bb9cce60bcea2a931c1) | `8d158fa9163dcb4bc1635bb9cce60bcea2a931c1` | 2026-07-01 | MIT |
| `babel` | [phetsims/babel](https://github.com/phetsims/babel/tree/c2488dc9c2d407407b711fdb5762dae6d001e94b) | `c2488dc9c2d407407b711fdb5762dae6d001e94b` | 2026-11-27 | MIT |
| `balloons-and-static-electricity` | [phetsims/balloons-and-static-electricity](https://github.com/phetsims/balloons-and-static-electricity/tree/6c927bc098c196f9754688c4b54f61a4b919490e) | `6c927bc098c196f9754688c4b54f61a4b919490e` | 2026-06-25 | GPL-3.0 |
| `bamboo` | [phetsims/bamboo](https://github.com/phetsims/bamboo/tree/a06240c45fe39c98accf6825d6454365618415c3) | `a06240c45fe39c98accf6825d6454365618415c3` | 2026-04-06 | MIT |
| `brand` | [phetsims/brand](https://github.com/phetsims/brand/tree/3748f9717bb6c13642cccd8c76894472f81f721d) | `3748f9717bb6c13642cccd8c76894472f81f721d` | 2026-03-30 | MIT |
| `build-an-atom` | [phetsims/build-an-atom](https://github.com/phetsims/build-an-atom/tree/1b64dfb6ec6883931b97b98adcbe7a98c15409d4) | `1b64dfb6ec6883931b97b98adcbe7a98c15409d4` | 2026-04-22 | GPL-3.0 |
| `charges-and-fields` | [phetsims/charges-and-fields](https://github.com/phetsims/charges-and-fields/tree/c9c4e17b5ac5de547b0d8c9452b55eb983e6a88f) | `c9c4e17b5ac5de547b0d8c9452b55eb983e6a88f` | 2026-04-02 | GPL-3.0 |
| `chipper` | [phetsims/chipper](https://github.com/phetsims/chipper/tree/5fe611969b5b60b1f58dc5b4d83cb79d4d001c69) | `5fe611969b5b60b1f58dc5b4d83cb79d4d001c69` | 2026-07-07 | MIT |
| `circuit-construction-kit-common` | [phetsims/circuit-construction-kit-common](https://github.com/phetsims/circuit-construction-kit-common/tree/94b429a68a279b2ad41e1031c809bb24b3ce5b4a) | `94b429a68a279b2ad41e1031c809bb24b3ce5b4a` | 2026-05-19 | GPL-3.0 |
| `circuit-construction-kit-dc` | [phetsims/circuit-construction-kit-dc](https://github.com/phetsims/circuit-construction-kit-dc/tree/3630c8846ff8c82a645924d0c8d441c342a6b6c0) | `3630c8846ff8c82a645924d0c8d441c342a6b6c0` | 2026-06-04 | GPL-3.0 |
| `collision-lab` | [phetsims/collision-lab](https://github.com/phetsims/collision-lab/tree/2d4a2a29d695ae56e18d38f3f22bec9771d9491b) | `2d4a2a29d695ae56e18d38f3f22bec9771d9491b` | 2026-03-30 | GPL-3.0 |
| `dot` | [phetsims/dot](https://github.com/phetsims/dot/tree/a425976d5f68b74dd99c3cdb5c5388fb88d69282) | `a425976d5f68b74dd99c3cdb5c5388fb88d69282` | 2026-06-16 | MIT |
| `griddle` | [phetsims/griddle](https://github.com/phetsims/griddle/tree/a2b35ff18d44bcaade1f6be46b2a5fecbc7c573e) | `a2b35ff18d44bcaade1f6be46b2a5fecbc7c573e` | 2026-03-30 | MIT |
| `joist` | [phetsims/joist](https://github.com/phetsims/joist/tree/b5e2959d6c74684bd6caf0b4ef09681414ede697) | `b5e2959d6c74684bd6caf0b4ef09681414ede697` | 2026-07-01 | MIT |
| `kite` | [phetsims/kite](https://github.com/phetsims/kite/tree/b7686ed3ecbae95ae93bdbe16b8eec7141e2a013) | `b7686ed3ecbae95ae93bdbe16b8eec7141e2a013` | 2026-03-30 | MIT |
| `nuclear-decay-common` | [phetsims/nuclear-decay-common](https://github.com/phetsims/nuclear-decay-common/tree/7cd6f84e239e0843702b5719fd95df4bbaefdb8f) | `7cd6f84e239e0843702b5719fd95df4bbaefdb8f` | 2026-07-07 | GPL-3.0 |
| `phet-core` | [phetsims/phet-core](https://github.com/phetsims/phet-core/tree/32a5205cb8820e4fb8cee3507d65475cab4345f4) | `32a5205cb8820e4fb8cee3507d65475cab4345f4` | 2026-03-30 | MIT |
| `phetcommon` | [phetsims/phetcommon](https://github.com/phetsims/phetcommon/tree/92defd570c6cbfe33eb8fb29946d7a12086e8102) | `92defd570c6cbfe33eb8fb29946d7a12086e8102` | 2026-03-30 | MIT |
| `phetmarks` | [phetsims/phetmarks](https://github.com/phetsims/phetmarks/tree/d81ab55544421e540366ae32579e3d8bba8ee261) | `d81ab55544421e540366ae32579e3d8bba8ee261` | 2026-05-07 | MIT |
| `query-string-machine` | [phetsims/query-string-machine](https://github.com/phetsims/query-string-machine/tree/26dc5594df5bcdcb115ea78143e5d969869f1398) | `26dc5594df5bcdcb115ea78143e5d969869f1398` | 2026-03-30 | MIT |
| `resistance-in-a-wire` | [phetsims/resistance-in-a-wire](https://github.com/phetsims/resistance-in-a-wire/tree/21e4daec5ed2e0d7cec29b662ef258fd38bb72ec) | `21e4daec5ed2e0d7cec29b662ef258fd38bb72ec` | 2026-06-29 | GPL-3.0 |
| `rutherford-scattering` | [phetsims/rutherford-scattering](https://github.com/phetsims/rutherford-scattering/tree/78f2b9f6dd6ee9c396fe4157129b98384d56c1c3) | `78f2b9f6dd6ee9c396fe4157129b98384d56c1c3` | 2026-06-18 | GPL-3.0 |
| `scenery-phet` | [phetsims/scenery-phet](https://github.com/phetsims/scenery-phet/tree/13a8f59bbd63c1d8aed1cfd9e9ddc73080117ec7) | `13a8f59bbd63c1d8aed1cfd9e9ddc73080117ec7` | 2026-07-07 | MIT |
| `scenery` | [phetsims/scenery](https://github.com/phetsims/scenery/tree/dc92335e32692bdf456d5325cee11a0adb134254) | `dc92335e32692bdf456d5325cee11a0adb134254` | 2026-06-29 | MIT |
| `sherpa` | [phetsims/sherpa](https://github.com/phetsims/sherpa/tree/556d51c41c7240c129eba6bebb798abf4e116883) | `556d51c41c7240c129eba6bebb798abf4e116883` | 2026-11-24 | third-party, various (see `sherpa/LICENSE`) |
| `shred` | [phetsims/shred](https://github.com/phetsims/shred/tree/4b24d2aff4ee9dcc2e63f509a30d6f6a5f84acf1) | `4b24d2aff4ee9dcc2e63f509a30d6f6a5f84acf1` | 2026-07-06 | GPL-3.0 |
| `sun` | [phetsims/sun](https://github.com/phetsims/sun/tree/28067b9eaba4778ea98fcaaa7fd69aaf1838a835) | `28067b9eaba4778ea98fcaaa7fd69aaf1838a835` | 2026-06-17 | MIT |
| `tambo` | [phetsims/tambo](https://github.com/phetsims/tambo/tree/dfc44bd1de84a52c0c08fb5c768f59cc176e6b63) | `dfc44bd1de84a52c0c08fb5c768f59cc176e6b63` | 2026-04-30 | MIT |
| `tandem` | [phetsims/tandem](https://github.com/phetsims/tandem/tree/ca94f06207b6893c21d557f8caef50eca8b15691) | `ca94f06207b6893c21d557f8caef50eca8b15691` | 2026-05-23 | MIT |
| `tappi` | [phetsims/tappi](https://github.com/phetsims/tappi/tree/cf3abd9380010e50339b40599856d4981b3aa335) | `cf3abd9380010e50339b40599856d4981b3aa335` | 2026-03-30 | GPL-3.0 |
| `twixt` | [phetsims/twixt](https://github.com/phetsims/twixt/tree/8a83e0017b1388c7fd36419ed78200693d3bc944) | `8a83e0017b1388c7fd36419ed78200693d3bc944` | 2026-03-30 | MIT |
| `utterance-queue` | [phetsims/utterance-queue](https://github.com/phetsims/utterance-queue/tree/a1043edf202165df9cf93da6a24ad56b9ca578d6) | `a1043edf202165df9cf93da6a24ad56b9ca578d6` | 2026-03-30 | MIT |
| `vegas` | [phetsims/vegas](https://github.com/phetsims/vegas/tree/6d98ce799fac93d5a4519b00f38933fa45e028e5) | `6d98ce799fac93d5a4519b00f38933fa45e028e5` | 2026-03-30 | MIT |
| `vibe` | [phetsims/vibe](https://github.com/phetsims/vibe/tree/b513bb4e0e8b5b1c01f11575138e667dbbe18071) | `b513bb4e0e8b5b1c01f11575138e667dbbe18071` | 2026-03-30 | MIT |
| `perennial-alias` | [phetsims/perennial](https://github.com/phetsims/perennial/tree/6d2af9e6a44c18f9589d56b07076db731394f176) | `6d2af9e6a44c18f9589d56b07076db731394f176` | 2026-07-07 | MIT |

Notes on the snapshot:

- `perennial-alias` is a copy of `perennial` (PhET's build tooling expects both names; only `perennial-alias` is used).
- `babel` (translations) is reduced to `babel/localeData.json`, `README.md` and `LICENSE`, because only English is
  built. Add the full repository back to build other locales.
- Per-repository developer-tooling notes files that are not needed to build were left out.
- `sherpa` and `babel` were still receiving automated commits after the other repositories were archived; their
  latest commits at the time of import were used.
- `phet-io` and the other PhET-iO repositories are not public and are not needed for `adapted-from-phet` builds.

## Modifications

GPL-3.0 requires modified versions to say what was changed. Relative to the upstream commits listed above:

- Import: the folder selection and the reductions described in the notes above.
- Modern theme for the shared user-interface components, so every simulation gets it without simulation-specific
  edits. The palette and helpers live in `sun/js/ModernTheme.ts`, and `git grep -n -i modern -- sun scenery-phet joist`
  lists every changed place. The helpers only replace library default colors (black/gray outlines, the classic
  light-blue button color, light-gray box fills); colors that a simulation sets on purpose, including all physics
  colour coding (charges, particles, wires, backgrounds), are unchanged.
  - `scenery-phet`: `PhetFont` uses the system font stack
    `Geist, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (was Arial; no web font is loaded).
    Play/pause/stop buttons use the teal accent (#12a594) with white icons.
  - `sun` buttons: new `ModernButtonAppearanceStrategy` (default for rectangular and round buttons) draws flat,
    solid buttons with a 1px outline, 8px corners and a slightly darker 2-3px bottom edge that compresses when
    pressed; hover and press darken the face. Default light-blue buttons become white with a slate border (#d9d9e0).
    Rectangular radio buttons are white with a teal outline and light teal tint when selected. Expand/collapse
    buttons are teal (+) and slate (-) instead of green and orange.
  - `sun` panels, accordion boxes, combo boxes and carousels: black/gray outlines become #e0e1e6, light-gray fills
    become #f9f9fb, corners grow to about 12px, and opaque panels get a very soft shadow.
  - `sun` checkboxes and radio buttons: rounded boxes that fill with teal and show a white check mark; radio buttons
    are a teal circle with a white dot; unselected outlines are slate (#8b8d98).
  - `sun` sliders: default thumb is a round 20x20 teal thumb (was 17x34), default tracks are light slate with round
    ends.
  - `joist`: light navigation bar (#fcfcfd) with slate text (#1c2024) and a thin separator line, fully opaque screen
    labels (contrast at least 4.5:1), light home screen with dark titles and a teal selection frame. As before,
    `?screens=N` with a single screen skips the home screen.
- Build tooling: `scripts/build-sims.sh` and `scripts/add-repos.sh` (new), and the built files in `dist/`.

The full history of changes is in the git log of this repository.

## Building

Requirements: Node.js 18.18+ / 20.9+ (tested with Node 22), npm, git and a POSIX shell (Git Bash works on Windows).
The repository root must be a git checkout (the build records `git rev-parse HEAD`).

```sh
# once: install the build tools (perennial-alias and chipper)
scripts/build-sims.sh --install

# build every simulation listed in the script into dist/
scripts/build-sims.sh

# build one or more simulations (any simulation folder in this repository)
scripts/build-sims.sh collision-lab build-an-atom

# write the HTML files somewhere else
scripts/build-sims.sh --out=/path/to/site/phet collision-lab
```

`scripts/build-sims.sh` runs the same task as `grunt build` in a PhET checkout (`chipper/js/grunt/tasks/build.ts`,
executed with `perennial-alias`'s `tsx`) with `--brands=adapted-from-phet --locales=en`, then copies
`<sim>/build/adapted-from-phet/<sim>_all_adapted-from-phet.html` to `dist/<sim>.html`. Type checking is skipped for
this brand (PhET's build only type-checks `phet` and `phet-io` builds).

### Adding another simulation

```sh
scripts/add-repos.sh <sim-repo>          # e.g. scripts/add-repos.sh gravity-force-lab
scripts/build-sims.sh <sim-repo>
```

If the build fails with a missing `../<repo>/...` import, add that library with `scripts/add-repos.sh <repo>` and build
again. Add the printed commit line to the table above, and the simulation to the default list in
`scripts/build-sims.sh` if it should be built by default.

## License

See [LICENSE](LICENSE). In short: simulation code is GPL-3.0, the shared libraries are MIT, PhET media are CC BY 4.0,
and each folder keeps its original LICENSE file. The combined builds in `dist/` are distributed under GPL-3.0, with the
complete corresponding source in this repository.
