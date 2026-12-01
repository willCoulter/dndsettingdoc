## Project

Elderan is a marketing/resource site for a tabletop D&D campaign of the same
name. It promotes the campaign and hosts lore and character-creation
resources for the players. Currently a single homepage
(`src/pages/index.astro`); more pages (lore codex, factions, sessions, etc.)
are expected to follow the same design language.

## Design language

Visual direction: a Path-of-Exile-style dark gaming landing page fused with
"ornate Rome meets generic high fantasy" — laurels, marble, weathered gold
leaf, column/heraldry motifs, carved-panel borders, alongside fantasy banners
and runes. Keep new pages/sections consistent with this:

- **Palette** (`src/styles/global.css`, Tailwind v4 `@theme`): deep
  obsidian/charcoal backgrounds (`--color-obsidian*`, `--color-charcoal`,
  `--color-stone*`), aged gold/bronze accents (`--color-gold*`,
  `--color-bronze*`), parchment cream text (`--color-parchment*`), plus
  faction accent colors (`--color-blood*`, `--color-verdigris`).
- **Type**: `--font-display` (Cinzel) for headings/labels/eyebrows,
  `--font-deco` (Cinzel Decorative) for rare ornamental moments,
  `--font-body` (Crimson Pro) for body copy. Headings are generally
  uppercase with wide tracking (`tracking-roman`, `tracking-[0.2em]`+).
- **Reusable utility classes** in `global.css`: `.panel-carved` +
  `.corner-ornament` (carved panel with corner brackets — save the four
  `.corner-ornament.{tl,tr,bl,br}` spans for one-off frames like the map or
  the city panel, not repeating cards), `.bg-marble` / `.bg-grain`
  (atmospheric texture), `.text-gold-gradient` / `.text-shimmer` (static gold
  leaf, reserve for hero titles and the closing CTA), `.btn .btn-primary` /
  `.btn .btn-ghost` (the one square button pair), `.link-draw` (text link
  with a drawn underline), `.lift-link` (2px lift for linked cards),
  `.zoom-frame` (1.03 photo zoom inside its frame).
- **Components** live in `src/components/` as `.astro` files (no React
  needed for this site so far — hover states are plain CSS). Every section
  opens with `<ChapterHead numeral="IV" label="…" title="…">intro</ChapterHead>`:
  a left-aligned, Roman-numbered codex chapter with the intro beside the
  title on wide screens. Content sits in `mx-auto max-w-[90rem]` with
  `px-5 sm:px-8 lg:px-12` so every section shares the same left/right edges.
- **Motion rules** (these replace the old fade-up/glow effects): nothing
  animates because the page scrolled, no content starts hidden, no shimmer,
  pulsing CTAs, rotating rays, embers or gloss sweeps. Hover is the motion
  layer: borders warm, linked cards lift 2px, photos zoom 1.03, underlines
  draw. `.animate-rise`, `.animate-flicker`, `.animate-ken-burns`,
  `.animate-pulse-glow`, `.glow-hover`'s lift and `.shine-sweep`'s gloss are
  now no-ops kept for older markup; don't use them in new work.
- **Avoid template tells**: three equal icon cards, coloured left-border
  stripe cards, alternating zig-zag image rows, centred
  eyebrow→heading→sigil→intro stacks on every section, pill buttons, and
  the same picture used twice on a page.
- **Hero imagery**: campaign art lives in `src/assets/` and should be
  rendered via Astro's `<Image>` from `astro:assets` (not a plain `<img>`)
  for optimization, with a dark gradient + grain overlay so text stays
  readable on top.
- Copy is fantasy-Roman flavored (legions, the Senate, oracles, provinces,
  the "Eagle Throne") — match that tone for new placeholder content.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
