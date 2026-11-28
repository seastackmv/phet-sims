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
| Balancing Act | `balancing-act` | `dist/balancing-act.html` |
| Bending Light | `bending-light` | `dist/bending-light.html` |
| Blackbody Spectrum | `blackbody-spectrum` | `dist/blackbody-spectrum.html` |
| Density | `density` | `dist/density.html` |
| Energy Forms and Changes | `energy-forms-and-changes` | `dist/energy-forms-and-changes.html` |
| Energy Skate Park: Basics | `energy-skate-park-basics` | `dist/energy-skate-park-basics.html` |
| Faraday's Law | `faradays-law` | `dist/faradays-law.html` |
| Forces and Motion: Basics | `forces-and-motion-basics` | `dist/forces-and-motion-basics.html` |
| Gases Intro | `gases-intro` | `dist/gases-intro.html` |
| Generator | `generator` | `dist/generator.html` |
| Geometric Optics | `geometric-optics` | `dist/geometric-optics.html` |
| Gravity and Orbits | `gravity-and-orbits` | `dist/gravity-and-orbits.html` |
| Hooke's Law | `hookes-law` | `dist/hookes-law.html` |
| Kepler's Laws | `keplers-laws` | `dist/keplers-laws.html` |
| Magnet and Compass | `magnet-and-compass` | `dist/magnet-and-compass.html` |
| Magnets and Electromagnets | `magnets-and-electromagnets` | `dist/magnets-and-electromagnets.html` |
| Masses and Springs | `masses-and-springs` | `dist/masses-and-springs.html` |
| Sound Waves | `sound-waves` | `dist/sound-waves.html` |
| States of Matter: Basics | `states-of-matter-basics` | `dist/states-of-matter-basics.html` |
| Under Pressure | `under-pressure` | `dist/under-pressure.html` |
| Vector Addition | `vector-addition` | `dist/vector-addition.html` |
| Wave Interference | `wave-interference` | `dist/wave-interference.html` |
| Wave on a String | `wave-on-a-string` | `dist/wave-on-a-string.html` |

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
| `balancing-act` | [phetsims/balancing-act](https://github.com/phetsims/balancing-act/tree/c8fe1f4f655fdb6d2929f7c15a98b8d19c665a9c) | `c8fe1f4f655fdb6d2929f7c15a98b8d19c665a9c` | 2026-03-30 | GPL-3.0 |
| `balloons-and-static-electricity` | [phetsims/balloons-and-static-electricity](https://github.com/phetsims/balloons-and-static-electricity/tree/6c927bc098c196f9754688c4b54f61a4b919490e) | `6c927bc098c196f9754688c4b54f61a4b919490e` | 2026-06-25 | GPL-3.0 |
| `bamboo` | [phetsims/bamboo](https://github.com/phetsims/bamboo/tree/a06240c45fe39c98accf6825d6454365618415c3) | `a06240c45fe39c98accf6825d6454365618415c3` | 2026-04-06 | MIT |
| `bending-light` | [phetsims/bending-light](https://github.com/phetsims/bending-light/tree/fc3a9de5031d9d95333404edf880338f2e803ed9) | `fc3a9de5031d9d95333404edf880338f2e803ed9` | 2026-04-02 | GPL-3.0 |
| `blackbody-spectrum` | [phetsims/blackbody-spectrum](https://github.com/phetsims/blackbody-spectrum/tree/77df87e3fda970475b2838a74418ab17b9a111cf) | `77df87e3fda970475b2838a74418ab17b9a111cf` | 2026-04-20 | GPL-3.0 |
| `brand` | [phetsims/brand](https://github.com/phetsims/brand/tree/3748f9717bb6c13642cccd8c76894472f81f721d) | `3748f9717bb6c13642cccd8c76894472f81f721d` | 2026-03-30 | MIT |
| `build-an-atom` | [phetsims/build-an-atom](https://github.com/phetsims/build-an-atom/tree/1b64dfb6ec6883931b97b98adcbe7a98c15409d4) | `1b64dfb6ec6883931b97b98adcbe7a98c15409d4` | 2026-04-22 | GPL-3.0 |
| `charges-and-fields` | [phetsims/charges-and-fields](https://github.com/phetsims/charges-and-fields/tree/c9c4e17b5ac5de547b0d8c9452b55eb983e6a88f) | `c9c4e17b5ac5de547b0d8c9452b55eb983e6a88f` | 2026-04-02 | GPL-3.0 |
| `chipper` | [phetsims/chipper](https://github.com/phetsims/chipper/tree/5fe611969b5b60b1f58dc5b4d83cb79d4d001c69) | `5fe611969b5b60b1f58dc5b4d83cb79d4d001c69` | 2026-07-07 | MIT |
| `circuit-construction-kit-common` | [phetsims/circuit-construction-kit-common](https://github.com/phetsims/circuit-construction-kit-common/tree/94b429a68a279b2ad41e1031c809bb24b3ce5b4a) | `94b429a68a279b2ad41e1031c809bb24b3ce5b4a` | 2026-05-19 | GPL-3.0 |
| `circuit-construction-kit-dc` | [phetsims/circuit-construction-kit-dc](https://github.com/phetsims/circuit-construction-kit-dc/tree/3630c8846ff8c82a645924d0c8d441c342a6b6c0) | `3630c8846ff8c82a645924d0c8d441c342a6b6c0` | 2026-06-04 | GPL-3.0 |
| `collision-lab` | [phetsims/collision-lab](https://github.com/phetsims/collision-lab/tree/2d4a2a29d695ae56e18d38f3f22bec9771d9491b) | `2d4a2a29d695ae56e18d38f3f22bec9771d9491b` | 2026-03-30 | GPL-3.0 |
| `density` | [phetsims/density](https://github.com/phetsims/density/tree/36ceb9fce06cb29739c388fc9883b42e79a4babc) | `36ceb9fce06cb29739c388fc9883b42e79a4babc` | 2026-04-02 | GPL-3.0 |
| `density-buoyancy-common` | [phetsims/density-buoyancy-common](https://github.com/phetsims/density-buoyancy-common/tree/0c835c642c0603531c3b9f0844fcb8b196abe003) | `0c835c642c0603531c3b9f0844fcb8b196abe003` | 2026-04-20 | GPL-3.0 |
| `dot` | [phetsims/dot](https://github.com/phetsims/dot/tree/a425976d5f68b74dd99c3cdb5c5388fb88d69282) | `a425976d5f68b74dd99c3cdb5c5388fb88d69282` | 2026-06-16 | MIT |
| `energy-forms-and-changes` | [phetsims/energy-forms-and-changes](https://github.com/phetsims/energy-forms-and-changes/tree/046215892bf2fc33e76135981e27aaf6c857cbf0) | `046215892bf2fc33e76135981e27aaf6c857cbf0` | 2026-03-30 | MIT |
| `energy-skate-park` | [phetsims/energy-skate-park](https://github.com/phetsims/energy-skate-park/tree/69e6580520149f81c9cab09562bbf300be9f07c3) | `69e6580520149f81c9cab09562bbf300be9f07c3` | 2026-06-03 | MIT |
| `energy-skate-park-basics` | [phetsims/energy-skate-park-basics](https://github.com/phetsims/energy-skate-park-basics/tree/83530257d32a8f7498c93b68de1469357a240317) | `83530257d32a8f7498c93b68de1469357a240317` | 2026-05-14 | GPL-3.0 |
| `faradays-electromagnetic-lab` | [phetsims/faradays-electromagnetic-lab](https://github.com/phetsims/faradays-electromagnetic-lab/tree/8390b87d5585af09f917d18fb7d045c80f0b91db) | `8390b87d5585af09f917d18fb7d045c80f0b91db` | 2026-05-15 | GPL-3.0 |
| `faradays-law` | [phetsims/faradays-law](https://github.com/phetsims/faradays-law/tree/67dbd62c1ead5d97076e0ed0194683057ae33135) | `67dbd62c1ead5d97076e0ed0194683057ae33135` | 2026-04-02 | GPL-3.0 |
| `fluid-pressure-and-flow` | [phetsims/fluid-pressure-and-flow](https://github.com/phetsims/fluid-pressure-and-flow/tree/cfc45e3a2bf21a7659631d69bf8d246a277377f9) | `cfc45e3a2bf21a7659631d69bf8d246a277377f9` | 2026-03-30 | GPL-3.0 |
| `forces-and-motion-basics` | [phetsims/forces-and-motion-basics](https://github.com/phetsims/forces-and-motion-basics/tree/50d708bb5b2226dbfcc0b1080957360d0e1c24fd) | `50d708bb5b2226dbfcc0b1080957360d0e1c24fd` | 2026-05-07 | GPL-3.0 |
| `gas-properties` | [phetsims/gas-properties](https://github.com/phetsims/gas-properties/tree/22fbbe16630fcfa94f236152159f71903e22faf0) | `22fbbe16630fcfa94f236152159f71903e22faf0` | 2026-05-07 | GPL-3.0 |
| `gases-intro` | [phetsims/gases-intro](https://github.com/phetsims/gases-intro/tree/39cf1c98566de25ca6f42cd8230be64b200dae85) | `39cf1c98566de25ca6f42cd8230be64b200dae85` | 2026-03-30 | GPL-3.0 |
| `generator` | [phetsims/generator](https://github.com/phetsims/generator/tree/843761693c869c96efe608ea5894a9a423324b2c) | `843761693c869c96efe608ea5894a9a423324b2c` | 2026-03-30 | GPL-3.0 |
| `geometric-optics` | [phetsims/geometric-optics](https://github.com/phetsims/geometric-optics/tree/ff7aa5721d9c3e3cff5a6a19871f0a23bd07070d) | `ff7aa5721d9c3e3cff5a6a19871f0a23bd07070d` | 2026-04-17 | GPL-3.0 |
| `gravity-and-orbits` | [phetsims/gravity-and-orbits](https://github.com/phetsims/gravity-and-orbits/tree/80a01fa226c925e6ae3739da50755da8f9f127d9) | `80a01fa226c925e6ae3739da50755da8f9f127d9` | 2026-06-30 | GPL-3.0 |
| `griddle` | [phetsims/griddle](https://github.com/phetsims/griddle/tree/a2b35ff18d44bcaade1f6be46b2a5fecbc7c573e) | `a2b35ff18d44bcaade1f6be46b2a5fecbc7c573e` | 2026-03-30 | MIT |
| `hookes-law` | [phetsims/hookes-law](https://github.com/phetsims/hookes-law/tree/2594acd495befbdacdf91a6711002783c2b3291f) | `2594acd495befbdacdf91a6711002783c2b3291f` | 2026-04-20 | GPL-3.0 |
| `joist` | [phetsims/joist](https://github.com/phetsims/joist/tree/b5e2959d6c74684bd6caf0b4ef09681414ede697) | `b5e2959d6c74684bd6caf0b4ef09681414ede697` | 2026-07-01 | MIT |
| `keplers-laws` | [phetsims/keplers-laws](https://github.com/phetsims/keplers-laws/tree/3f58a974029d91c6d2f3e1856bb342d3c1b70eb2) | `3f58a974029d91c6d2f3e1856bb342d3c1b70eb2` | 2026-05-20 | GPL-3.0 |
| `kite` | [phetsims/kite](https://github.com/phetsims/kite/tree/b7686ed3ecbae95ae93bdbe16b8eec7141e2a013) | `b7686ed3ecbae95ae93bdbe16b8eec7141e2a013` | 2026-03-30 | MIT |
| `magnet-and-compass` | [phetsims/magnet-and-compass](https://github.com/phetsims/magnet-and-compass/tree/88c5c127c5719e4273dca3767d5daddafa1bd930) | `88c5c127c5719e4273dca3767d5daddafa1bd930` | 2026-03-30 | GPL-3.0 |
| `magnets-and-electromagnets` | [phetsims/magnets-and-electromagnets](https://github.com/phetsims/magnets-and-electromagnets/tree/69648a149fa86df698ee89e9c15ae03f4e5a7ea4) | `69648a149fa86df698ee89e9c15ae03f4e5a7ea4` | 2026-03-30 | GPL-3.0 |
| `masses-and-springs` | [phetsims/masses-and-springs](https://github.com/phetsims/masses-and-springs/tree/baa8be74d620a679f0797fb3d5996a1a8ef0e093) | `baa8be74d620a679f0797fb3d5996a1a8ef0e093` | 2026-03-30 | GPL-3.0 |
| `mobius` | [phetsims/mobius](https://github.com/phetsims/mobius/tree/953876f0f77a64d848d2f6736141d9aae84c02fc) | `953876f0f77a64d848d2f6736141d9aae84c02fc` | 2026-03-30 | MIT |
| `my-solar-system` | [phetsims/my-solar-system](https://github.com/phetsims/my-solar-system/tree/4483528f898181d1390d0c06a9bf66a01fd7568c) | `4483528f898181d1390d0c06a9bf66a01fd7568c` | 2026-06-04 | GPL-3.0 |
| `nitroglycerin` | [phetsims/nitroglycerin](https://github.com/phetsims/nitroglycerin/tree/f33ae3c7e6764963dac543f0fa184cbc58804d61) | `f33ae3c7e6764963dac543f0fa184cbc58804d61` | 2026-03-30 | MIT |
| `nuclear-decay-common` | [phetsims/nuclear-decay-common](https://github.com/phetsims/nuclear-decay-common/tree/7cd6f84e239e0843702b5719fd95df4bbaefdb8f) | `7cd6f84e239e0843702b5719fd95df4bbaefdb8f` | 2026-07-07 | GPL-3.0 |
| `perennial-alias` | [phetsims/perennial](https://github.com/phetsims/perennial/tree/6d2af9e6a44c18f9589d56b07076db731394f176) | `6d2af9e6a44c18f9589d56b07076db731394f176` | 2026-07-07 | MIT |
| `phet-core` | [phetsims/phet-core](https://github.com/phetsims/phet-core/tree/32a5205cb8820e4fb8cee3507d65475cab4345f4) | `32a5205cb8820e4fb8cee3507d65475cab4345f4` | 2026-03-30 | MIT |
| `phetcommon` | [phetsims/phetcommon](https://github.com/phetsims/phetcommon/tree/92defd570c6cbfe33eb8fb29946d7a12086e8102) | `92defd570c6cbfe33eb8fb29946d7a12086e8102` | 2026-03-30 | MIT |
| `phetmarks` | [phetsims/phetmarks](https://github.com/phetsims/phetmarks/tree/d81ab55544421e540366ae32579e3d8bba8ee261) | `d81ab55544421e540366ae32579e3d8bba8ee261` | 2026-05-07 | MIT |
| `query-string-machine` | [phetsims/query-string-machine](https://github.com/phetsims/query-string-machine/tree/26dc5594df5bcdcb115ea78143e5d969869f1398) | `26dc5594df5bcdcb115ea78143e5d969869f1398` | 2026-03-30 | MIT |
| `resistance-in-a-wire` | [phetsims/resistance-in-a-wire](https://github.com/phetsims/resistance-in-a-wire/tree/21e4daec5ed2e0d7cec29b662ef258fd38bb72ec) | `21e4daec5ed2e0d7cec29b662ef258fd38bb72ec` | 2026-06-29 | GPL-3.0 |
| `rutherford-scattering` | [phetsims/rutherford-scattering](https://github.com/phetsims/rutherford-scattering/tree/78f2b9f6dd6ee9c396fe4157129b98384d56c1c3) | `78f2b9f6dd6ee9c396fe4157129b98384d56c1c3` | 2026-06-18 | GPL-3.0 |
| `scenery` | [phetsims/scenery](https://github.com/phetsims/scenery/tree/dc92335e32692bdf456d5325cee11a0adb134254) | `dc92335e32692bdf456d5325cee11a0adb134254` | 2026-06-29 | MIT |
| `scenery-phet` | [phetsims/scenery-phet](https://github.com/phetsims/scenery-phet/tree/13a8f59bbd63c1d8aed1cfd9e9ddc73080117ec7) | `13a8f59bbd63c1d8aed1cfd9e9ddc73080117ec7` | 2026-07-07 | MIT |
| `sherpa` | [phetsims/sherpa](https://github.com/phetsims/sherpa/tree/556d51c41c7240c129eba6bebb798abf4e116883) | `556d51c41c7240c129eba6bebb798abf4e116883` | 2026-11-24 | third-party, various (see `sherpa/LICENSE`) |
| `shred` | [phetsims/shred](https://github.com/phetsims/shred/tree/4b24d2aff4ee9dcc2e63f509a30d6f6a5f84acf1) | `4b24d2aff4ee9dcc2e63f509a30d6f6a5f84acf1` | 2026-07-06 | GPL-3.0 |
| `solar-system-common` | [phetsims/solar-system-common](https://github.com/phetsims/solar-system-common/tree/8e0fb37fe07e75fdc4e8ca35df7cfacae8cc33d0) | `8e0fb37fe07e75fdc4e8ca35df7cfacae8cc33d0` | 2026-03-30 | GPL-3.0 |
| `sound-waves` | [phetsims/sound-waves](https://github.com/phetsims/sound-waves/tree/0106bab730bf41b6f1da46dade29500b99e619db) | `0106bab730bf41b6f1da46dade29500b99e619db` | 2026-03-30 | GPL-3.0 |
| `states-of-matter` | [phetsims/states-of-matter](https://github.com/phetsims/states-of-matter/tree/9380195ad45c4b2cd5c2a09a220c4a2b011b4c8c) | `9380195ad45c4b2cd5c2a09a220c4a2b011b4c8c` | 2026-04-02 | GPL-3.0 |
| `states-of-matter-basics` | [phetsims/states-of-matter-basics](https://github.com/phetsims/states-of-matter-basics/tree/d2b60cee62e7538acfe3a3327a517b01313651e7) | `d2b60cee62e7538acfe3a3327a517b01313651e7` | 2026-03-30 | GPL-3.0 |
| `sun` | [phetsims/sun](https://github.com/phetsims/sun/tree/28067b9eaba4778ea98fcaaa7fd69aaf1838a835) | `28067b9eaba4778ea98fcaaa7fd69aaf1838a835` | 2026-06-17 | MIT |
| `tambo` | [phetsims/tambo](https://github.com/phetsims/tambo/tree/dfc44bd1de84a52c0c08fb5c768f59cc176e6b63) | `dfc44bd1de84a52c0c08fb5c768f59cc176e6b63` | 2026-04-30 | MIT |
| `tandem` | [phetsims/tandem](https://github.com/phetsims/tandem/tree/ca94f06207b6893c21d557f8caef50eca8b15691) | `ca94f06207b6893c21d557f8caef50eca8b15691` | 2026-05-23 | MIT |
| `tappi` | [phetsims/tappi](https://github.com/phetsims/tappi/tree/cf3abd9380010e50339b40599856d4981b3aa335) | `cf3abd9380010e50339b40599856d4981b3aa335` | 2026-03-30 | GPL-3.0 |
| `twixt` | [phetsims/twixt](https://github.com/phetsims/twixt/tree/8a83e0017b1388c7fd36419ed78200693d3bc944) | `8a83e0017b1388c7fd36419ed78200693d3bc944` | 2026-03-30 | MIT |
| `under-pressure` | [phetsims/under-pressure](https://github.com/phetsims/under-pressure/tree/af59ce38e3da13bbba385e28b2706dc8bd3fb581) | `af59ce38e3da13bbba385e28b2706dc8bd3fb581` | 2026-03-30 | GPL-3.0 |
| `utterance-queue` | [phetsims/utterance-queue](https://github.com/phetsims/utterance-queue/tree/a1043edf202165df9cf93da6a24ad56b9ca578d6) | `a1043edf202165df9cf93da6a24ad56b9ca578d6` | 2026-03-30 | MIT |
| `vector-addition` | [phetsims/vector-addition](https://github.com/phetsims/vector-addition/tree/06059e4f58fe5f93767ffc416711b2e6c9624310) | `06059e4f58fe5f93767ffc416711b2e6c9624310` | 2026-05-19 | GPL-3.0 |
| `vegas` | [phetsims/vegas](https://github.com/phetsims/vegas/tree/6d98ce799fac93d5a4519b00f38933fa45e028e5) | `6d98ce799fac93d5a4519b00f38933fa45e028e5` | 2026-03-30 | MIT |
| `vibe` | [phetsims/vibe](https://github.com/phetsims/vibe/tree/b513bb4e0e8b5b1c01f11575138e667dbbe18071) | `b513bb4e0e8b5b1c01f11575138e667dbbe18071` | 2026-03-30 | MIT |
| `wave-interference` | [phetsims/wave-interference](https://github.com/phetsims/wave-interference/tree/5443da094116592a549b45eb362a90600a87e4f5) | `5443da094116592a549b45eb362a90600a87e4f5` | 2026-07-07 | MIT |
| `wave-on-a-string` | [phetsims/wave-on-a-string](https://github.com/phetsims/wave-on-a-string/tree/7e7a0de08a3caac90dd9cdbc5a88ba0f4b77e61a) | `7e7a0de08a3caac90dd9cdbc5a88ba0f4b77e61a` | 2026-04-17 | GPL-3.0 |

Notes on the snapshot:

- `perennial-alias` is a copy of `perennial` (PhET's build tooling expects both names; only `perennial-alias` is used).
- `babel` (translations) is reduced to `babel/localeData.json`, `README.md` and `LICENSE`, because only English is
  built. Add the full repository back to build other locales.
- Per-repository developer-tooling notes files that are not needed to build were left out.
- `sherpa` and `babel` were still receiving automated commits after the other repositories were archived; their
  latest commits at the time of import were used.
- `phet-io` and the other PhET-iO repositories are not public and are not needed for `adapted-from-phet` builds.
- Simulations added later (balancing-act and the others after alpha-decay in the list above) were imported the same
  way with `scripts/add-repos.sh`, together with the libraries they need (density-buoyancy-common, energy-skate-park,
  faradays-electromagnetic-lab, fluid-pressure-and-flow, gas-properties, mobius, my-solar-system, nitroglycerin,
  solar-system-common, states-of-matter).
- Density uses WebGL for its 3D view; browsers without WebGL show a notice instead of the 3D scene.

## Modifications

GPL-3.0 requires modified versions to say what was changed. Relative to the upstream commits listed above:

- Import: the folder selection and the reductions described in the notes above (including leaving out per-repository
  developer-tooling notes files).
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
