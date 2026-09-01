# JAPAN — A Civilization in Continuous Reinvention

An 80-scene cinematic documentary presentation, built as a single self-contained
HTML file. No build step, no dependencies, no network requests except web fonts.

Open `index.html` in any modern browser.

## Controls

| Key | Action |
|---|---|
| `←` `→` / `Space` / `PageUp` `PageDown` | previous / next scene |
| `N` | speaker notes for the current scene |
| `O` | scene index (all 80 scenes, grouped by act, plus the production note) |
| `F` | fullscreen |
| `Home` / `End` | first / last scene |
| `Esc` | close notes or index |

Scroll, swipe and the edge arrows also navigate. The URL carries the scene
number (`index.html#47`), so any scene can be linked or reloaded directly.

Scene 80 is a single scene with three beats — scenarios, reprise, close —
advanced with the same arrow key.

## Structure

| Act | Scenes | |
|---|---|---|
| I | 1–10 | The Land |
| II | 11–20 | Before Modern Japan |
| III | 21–32 | The Age of Warriors |
| IV | 33–44 | The Great Transformation |
| V | 45–60 | From Ruins to Economic Power |
| VI | 61–68 | The Invisible Japan |
| VII | 69–74 | A Day in Modern Japan |
| VIII | 75–78 | Japan & the World |
| IX | 79–80 | Japan Tomorrow |

The argument running through all nine acts is a four-step chain —
**Constraint → Response → Adaptation → Reinvention** — which appears as an
explicit device on the scenes where it does the most work (2, 6, 12, 33).

## Imagery — please read before presenting

**Every image in this deck is original generated artwork.** The landscapes,
textures, portraits and abstract plates are drawn at runtime on `<canvas>` from
seeded noise functions; the maps are drawn from real longitude/latitude
waypoints; the charts and diagrams are drawn from the data in the source.

Nothing in the deck is a photograph, and **no invented image is presented as an
archival one** — a rule the brief requires and the deck follows strictly. The
Scene 67 portrait grid uses deliberately abstract figures rather than fabricated
photorealistic faces, and says so on the slide.

For a produced version, the slots to replace with licensed material are:

- the full-bleed `data-art` plates (cinematic landscape and texture backgrounds)
- the Scene 67 portrait grid — replace with licensed documentary portraits
- historical scenes (11–44) — replace plates with museum-collection artwork,
  woodblock prints, manuscripts and authenticated archival photography

The maps, charts and diagrams are final and need no replacement.

## Data and sources

Every statistic carries a year and a source on the slide itself; fuller context,
caveats and the reasoning behind each number are in the speaker notes (`N`).

Current figures were verified against the most recent releases available at the
time of writing (September 2026), including:

- **2025 Population Census** preliminary counts, Statistics Bureau of Japan
  (released 29 May 2026) — 123,049,524; a fall of 3.1 million in five years
- **MHLW Vital Statistics 2025** — 671,236 births; total fertility rate 1.14
- **Statistics Bureau, September 2025** — 36.19 million aged 65+, 29.4%
- **IMF World Economic Outlook, April 2026** — nominal GDP ~$4.4 trn (2025)
- **MHLW, October 2025** — 2.57 million foreign workers, a record
- **JNTO, 2025** — 42.7 million inbound visitors; ¥9.5 trn visitor spending
- **IPSS Population Projections for Japan (2023)** — 2070 medium variant

Where a number could not be verified with confidence it was omitted or stated as
an approximation. Where a figure is contested or definition-dependent — the
urbanisation measure, Edo's population, wartime casualty estimates, festival
counts, market-share percentages — the slide or its notes says so explicitly.

## Editorial standards applied

- Imperial expansion, the war, and documented atrocities are covered directly
  (Scenes 40–44), with the distinction between what is documented and what is
  genuinely disputed stated precisely.
- Cultural concepts (Scene 18) are presented as historically situated ideas with
  known origins, not as explanations of national behaviour.
- Scene 66 replaces cultural-essence claims about Japanese society with
  institutional and incentive explanations, and names what has measurably changed.
- Company case studies (53–57) include failures, limits and criticism.
- Scene 80 labels its three futures as **scenarios, not forecasts**.

## Design system

Dark-committed single theme — this is a projected documentary, not a document.

- **Ground** `#0B0E11` ink · **text** `#E8E3D9` washi · **muted** `#9AA3AC`
- **Accents** `#2FA98C` oxidised-copper jade (primary) · `#BC861C` brass ·
  `#5B82D6` indigo · `#E4614A` vermilion, *reserved for rupture moments only*
  (Perry, 1945, the bubble) · `#A972C4` lilac
- Each act retunes the ground and accent — earth for origins, soot for Meiji,
  steel for industry, indigo for culture, cool cyan for the future.
- **Type** Shippori Mincho (display) · Zen Kaku Gothic New (body) ·
  IBM Plex Mono (data, sources, timestamps)
- Layout is a fixed 16:9 stage with container-query typography, so every scene
  scales exactly with the viewport. Around twenty scene archetypes keep
  consecutive slides from sharing a shape.

The five-colour categorical series was validated for the dark surface against
lightness band, chroma floor, colour-vision-deficiency separation, normal-vision
separation and contrast — all six checks pass.
