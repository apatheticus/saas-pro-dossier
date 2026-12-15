<p align="center">
  <img src="docs/hero.svg" alt="SaaS Pro Dossier Design System. The SaaSPro wordmark beside a tilted stack of three small app pages: a chart page, a board, and a list with a detail panel. 55 components, 194 tokens, 38 icons, 6 UI kits, light and dark themes." width="100%">
</p>

# SaaS Pro Dossier

The SaaS Pro design system as an intelligence briefing: ink on warm paper, signal orange, square corners and hard rules. Packaged as an agent skill for Claude Code.

Install it in a project and Claude designs in the SaaS Pro Dossier brand: frosted glass over a soft warm paper page, a signal orange brand core, dark ink black data cards and solid accent chips. It works for throwaway mockups and for production code, in a light and a dark theme.

SaaS Pro Dossier is a theme of SaaS Pro Design v2. The components, the layout, the page recipe and the motion are the same. The colors, the corners, the shadows and the type of titles and labels are its own, in a light and a dark theme. Its sister themes are SaaS Pro Blackout and SaaS Pro Aegis.

This repo is generated. The master copy is `saas-pro-design`, and its `tools/variants.mjs` writes this repo. Make a change there and run it again: an edit made here is overwritten on the next run. Deploy to projects from here.

| | |
|---|---|
| Skill name | `saaspro-dossier` |
| Version | v2, style A ("Evolve") |
| Invoke | `/saaspro-dossier`, or ask for SaaS Pro Dossier UI and Claude loads it |
| Installs to | `<project>/.claude/skills/saaspro-dossier/` |
| Size | 7.5 MB, of which 4.2 MB is `vendor/` (demo pages only) |
| License | MIT |

## Contents

- [What is in the skill](#what-is-in-the-skill)
- [Theme](#theme)
- [Requirements](#requirements)
- [Install](#install)
- [Use](#use)
- [How the skill works](#how-the-skill-works)
- [Skill layout](#skill-layout)
- [Repo layout](#repo-layout)
- [Develop](#develop)
- [Check a build](#check-a-build)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## What is in the skill

<p align="center">
  <img src="docs/at-a-glance.svg" alt="The skill at a glance: 55 components, 194 tokens, 38 icons, 6 UI kits. Tokens by file: colors 110, spacing 32, typography 41, motion 11. Components by group: display 20, forms 11, charts 9, feedback 8, navigation 7." width="100%">
</p>

| Part | Count | Where |
|---|---|---|
| Design tokens (CSS custom properties) | 194 | `tokens/`: colors 110, spacing 32, typography 41, motion 11 |
| Themes | 2 | Light and dark. Dark is `data-theme="dark"`; it redefines 45 of the tokens |
| React components | 55 | `components/`: display 20, forms 11, charts 9, feedback 8, navigation 7 |
| Full screens (UI kits) | 6 | `ui_kits/`: orders, dashboard, analytics, customers, settings, auth |
| Line icons | 38 | `ui_kits/icons.js` |
| Foundation specimen cards | 15 | `guidelines/` |
| Brand fonts | 2 | `fonts/`: Plus Jakarta Sans, JetBrains Mono |
| Standards | 2 | `DESIGN.md` (visual), `MOTION.md` (motion) |
| Whole system on one page | 2 | `SaaS Pro Dossier Brand Book.html`, `reference/Reference Sheet.html` |

Each component is three files: `Name.jsx` (the source), `Name.d.ts` (the props) and `Name.prompt.md` (when and how to use it, written for the agent).

Nothing loads from the network. Fonts, icons and the demo pages' scripts are all local files.

## Theme

The SaaS Pro design system as an intelligence briefing: ink on warm paper, signal orange, square corners and hard rules.

| Color | Hex | Job in the system |
|---|---|---|
| Signal orange | `#F0641E` | Brand: primary buttons, the active route, selected rows, striped bars. It carries ink text. |
| Ink | `#171613` | Headings, every rule and outline, the top bar and the data cards (`--navy-900`). |
| Paper | `#F3EFE6` | The page. Cards are a lighter sheet (`#FBF9F4`). |
| Sage | `#9CC4A6` | Good news on data cards. Salmon `#F2A08C` is bad news, mustard `#E8C547` the third accent. |
| Archive red | `#B3261E` | The danger button (`--fill-danger`). Danger as a line or dot is a lighter red, and success is forest green; both are listed below. |

What differs from SaaS Pro Design:

- Text on a brand fill is ink (`--text-on-brand` is `--ink-fixed`), because orange cannot carry white text.
- The top bar is ink (`--fill-header`), not brand.
- Corners are square everywhere (`--radius-max` is 0). Avatars, pills, switches and dots are square.
- No shadows. Every card, control and divider is drawn with a solid ink rule.
- Card titles, labels and badges are JetBrains Mono capitals, and card titles are numbered `01 /`, `02 /` in page order. The page title is 36px.
- Neutrals are warm, the page is paper, and there are no gradients: every `--grad-*` token is a flat fill.

Token names are the same as in SaaS Pro Design, so a page moves between the systems by swapping its stylesheet. A name says the job, not the hue: `--navy-900` is the dark data card and `--accent-coral` is the "bad news" accent, whatever their color here. The rules say "navy" for the dark card for the same reason.

This theme adds tokens SaaS Pro Design does not have: `--text-on-brand-chip`, `--radius-max`, `--radius-round`, and the type tokens `--font-title`, `--font-label`, `--font-number`, `--font-display` and `--font-badge` with their case, tracking and scale. They are at the end of the first block in `tokens/typography.css` and `tokens/spacing.css`.

Every color that is not named above is a tint or shade worked out from one of them, at the lightness of the SaaS Pro token it replaces, then moved until it meets the same contrast rule.

Colors moved to meet a contrast rule, hue kept, by the least that passes:

- `--success` is `#3F8855`, not `#1F6B3A`: made lighter to reach 3:1 as a graphic on a dark-theme card.
- `--warning` is `#D7B431`, not `#E8C547`: made darker to reach 2:1 as a fill on white.
- `--danger` is `#D5493C`, not `#B3261E`: made lighter to reach 3:1 as a graphic on a dark-theme card.

Where this theme bends a rule:

- `--text-on-purple` flips to `--ink-fixed` (5.69:1)

Contrast: every pair the SaaS Pro Design audit checks passes here too, in both themes.

## Requirements

- **To use the skill:** Claude Code. The skill is a plain folder with a `SKILL.md`, so any agent that reads that layout can use it, but `install.sh` targets Claude Code's `.claude/skills/`.
- **To install:** `bash` and `rsync`.
- **To rebuild:** Node, and nothing else. There is no `package.json` and no `npm install`: the build scripts use the Babel copy in `saaspro-dossier/vendor/`. Tested with Node 24.
- **To check a build in a browser:** any static file server, such as `python3 -m http.server`.

## Install

Into one project:

```bash
./install.sh /path/to/project
```

This mirrors `saaspro-dossier/` into `/path/to/project/.claude/skills/saaspro-dossier/`.

- It is a full copy, not a symlink.
- It is an exact mirror (`rsync --delete`). Edits made in the installed copy are overwritten, so make changes here and run it again.
- It ends with a `diff` of source and target and prints `installed: <path>`.

For every project on the machine, pass your home folder. The script appends `.claude/skills/saaspro-dossier` to whatever folder it is given:

```bash
./install.sh ~
```

To update an install, run the same command again. To remove one, delete the installed `saaspro-dossier/` folder.

## Use

Type the skill's name:

```
/saaspro-dossier
```

With no other guidance, Claude asks what you want to build, asks a few questions, then acts as the designer.

Or just ask. Claude loads the skill when the request matches its description:

```
Mock up a billing page for SaaS Pro Dossier.
Build the customers list in React, on brand, using the SaaS Pro Dossier tokens.
Move this v1 orders page to v2.
```

What comes back depends on the job:

- **Mockups, slides, prototypes:** Claude copies the assets out and writes static HTML files you can open.
- **Production code:** Claude reads the rules, copies the tokens and fonts, and writes code in your stack.

### Light and dark

The dark theme is one attribute. Put it on `html`, or on any wrapper to make only that region dark:

```html
<html data-theme="dark">
```

No component takes a theme prop. They read the tokens, and a `[data-theme="dark"]` block at the end of `tokens/colors.css` and `tokens/spacing.css` redefines the ones that change. The rules are in `DESIGN.md` §2.

The demo pages load `theme.js`, which sets the attribute before first paint: `?theme=dark` or `?theme=light` in the URL wins, then the choice saved by a switch, then light. The Brand Book and the Reference Sheet each have a Light and Dark switch, so one file shows both themes.

### Use the tokens and components by hand

Tokens: link `styles.css`. It imports the four files in `tokens/`, and `tokens/typography.css` imports `fonts/fonts.css`, so copy `styles.css`, `tokens/` and `fonts/` together.

Demo pages load the prebuilt bundle, which puts every component on one global:

```html
<link rel="stylesheet" href="styles.css">
<script src="vendor/react.development.js"></script>
<script src="vendor/react-dom.development.js"></script>
<script src="vendor/babel.min.js"></script>
<script src="_ds_bundle.js"></script>
<script src="ui_kits/icons.js"></script>
<script type="text/babel">
  const { Button, KpiPanel, NotchedCard } = window.SaaSProDesignSystem_a02003;
  const I = window.SPIcons; // I.search(16)
</script>
```

That setup is for demo pages only. Production code should use its own React build and take the components from the `.jsx` sources.

## How the skill works

<p align="center">
  <img src="docs/read-order.svg" alt="A request goes to the skill. Claude reads SKILL.md and readme.md every time, then DESIGN.md, MOTION.md, a component prompt file and the orders kit as the task needs them. The result is static HTML mockups or production code." width="100%">
</p>

Claude reads only what the task needs, in this order:

1. **`SKILL.md`** is the entry point. Its `description` is what Claude matches a request against. The body says what to read next.
2. **`readme.md`** holds the foundations (color, type, radii, shadows, content tone, icons) and an index of every folder.
3. **`DESIGN.md`** is the visual standard and the source of truth. §5 has the rule for every component, §8 is the v2 page recipe, §9 is the v1 to v2 checklist.
4. **`MOTION.md`** is the motion standard: durations, easings, patterns and the reduced-motion rule.
5. **`components/**/Name.prompt.md`** and **`Name.d.ts`** are read per component, as needed.
6. **`ui_kits/orders/`** is the reference page for a new v2 screen.

`SKILL.md` frontmatter:

| Field | Value |
|---|---|
| `name` | `saaspro-dossier` |
| `description` | When to use the skill. Change it and you change when Claude picks it. |
| `user-invocable` | `true`, which makes `/saaspro-dossier` work |
| `license` | `MIT`. The terms ship with the skill as `LICENSE.txt`. |

### The page it builds

A new v2 page follows the recipe in `DESIGN.md` §8. The six kits show it bent to fit other kinds of page.

<p align="center">
  <img src="docs/page-recipe.svg" alt="The v2 page recipe, shown on a wireframe inside the brand top bar and glass sidebar. From top to bottom: 1 head, 2 top grid with a KpiPanel beside one panel, 3 filter row, 4 NotchedCard holding the main list and its detail panel, 5 foot of the card." width="100%">
</p>

## Skill layout

```
saaspro-dossier/
├── SKILL.md                    entry point: name, description, what to read
├── LICENSE.txt                 MIT, so installed copies carry it
├── readme.md                   foundations and index
├── DESIGN.md                   visual standard (source of truth)
├── MOTION.md                   motion standard
├── styles.css                  imports tokens/*.css
├── tokens/                     colors, typography, spacing, motion; light and dark
├── theme.js                    sets data-theme on the demo pages before first paint
├── fonts/                      Plus Jakarta Sans, JetBrains Mono (woff2)
├── components/
│   ├── forms/                  11 components + forms.card.html
│   ├── display/                20 components + display.card.html, patterns.card.html
│   ├── feedback/               8 components + feedback.card.html
│   ├── navigation/             7 components + navigation.card.html
│   └── charts/                 9 components + charts.card.html
├── ui_kits/                    6 screens, each with index.html and README.md; icons.js
├── guidelines/                 15 foundation specimen cards
├── reference/                  Reference Sheet.html, its two .jsx parts, hero-stack.js
├── SaaS Pro Dossier Brand Book.html    the whole system in one self-contained file
├── uploads/saaspro.jpg         the image the system was derived from
├── vendor/                     React, ReactDOM, Babel, GSAP for the demo pages
├── _ds_bundle.js               built from the .jsx files. Do not edit.
├── _ds_manifest.json           list of components, cards and tokens
└── _adherence.oxlintrc.json    oxlint rules: raw hex, raw px, off-brand fonts, props
```

## Repo layout

| Path | What it is | Installed? |
|---|---|---|
| `saaspro-dossier/` | The skill | Yes |
| `install.sh` | Copies the skill into a project | No |
| `tools/build-ds.mjs` | Rebuilds `_ds_bundle.js` | No |
| `tools/brand-book.mjs` | Unpacks and repacks the Brand Book | No |
| `tools/build-docs.mjs` | Redraws the pictures in `docs/` | No |
| `brand-book/` | The Brand Book's sources: `src/bb-*.jsx`, `template.html` | No |
| `docs/` | The pictures in this README, drawn by `tools/build-docs.mjs` | No |
| `LICENSE` | MIT. `saaspro-dossier/LICENSE.txt` is the copy that is installed | No |

## Develop

<p align="center">
  <img src="docs/build-and-deploy.svg" alt="Build and deploy, as a board of four lanes. Sources: components, icons, tokens and the Brand Book parts. Tools: build-ds.mjs and brand-book.mjs build. Built files: _ds_bundle.js and the Brand Book. Deploy: install.sh copies the skill into .claude/skills in each project. Two check commands run before a pull request." width="100%">
</p>

### After editing a component

`saaspro-dossier/_ds_bundle.js` is built from the `.jsx` files. The demo pages load the bundle, not the sources, so rebuild after any component change:

```bash
node tools/build-ds.mjs          # rebuild
node tools/build-ds.mjs --check  # exit 1 if the bundle is stale
```

### Add a component

1. Add `Name.jsx`, `Name.d.ts` and `Name.prompt.md` to the right folder under `saaspro-dossier/components/`. The `.jsx` must have `export function Name`.
2. Add an entry to `components` in `_ds_manifest.json`, kept sorted by path.
3. Add its prop rules to `_adherence.oxlintrc.json`.
4. Add its rule to `DESIGN.md` §5 and list it in `readme.md`.
5. Run `node tools/build-ds.mjs`, then `node tools/brand-book.mjs build`.
6. Run `node tools/build-docs.mjs` to redraw the pictures, then update the counts in the text of this README.

Components cannot import each other. Each is compiled into its own scope.

### After editing the Brand Book

The Brand Book is one self-contained HTML file. Its sources live in `brand-book/`, and the file is built from them plus the component bundle, the icon set, the fonts and the vendor scripts in `saaspro-dossier/`.

```bash
node tools/build-ds.mjs          # first, if a component or a reference/*.jsx file changed
node tools/brand-book.mjs build  # rebuild the Brand Book's bundle and repack the HTML
node tools/brand-book.mjs check  # unpack, repack, and compare byte for byte
```

Rebuild it after any change to a component, an icon or a token, or it will show stale ones.

Token CSS is copied inline in `brand-book/template.html`. When `tokens/*.css` gains a token, add it there too: `build` stops and names any that are missing. The dark blocks are copied there as well and are not checked, so change a dark value in both places. The reduced-motion block from `tokens/motion.css` is also copied there by hand and is not checked, so change both together.

Run `node tools/brand-book.mjs` with no command for the full notes.

### Deploy the change

Run `./install.sh /path/to/project` again for each project that has the skill.

### The pictures

The five pictures in `docs/` are animated SVG, drawn in the system itself: its color tokens, its icons, its keyframes and durations, and its two fonts (ASCII subsets, embedded, so nothing loads from the network).

- They follow `MOTION.md` §6: under reduced motion each one shows its finished state and stands still.
- They read their counts from the files: components from `_ds_manifest.json`, tokens from `tokens/*.css`, icons from `ui_kits/icons.js`, kits from `ui_kits/`. A redraw brings them up to date. The counts in the text of this README are typed by hand.
- Text in a picture can use plain ASCII, `§` and `·` only. Any other character falls back to the system font.
- The stack in `docs/hero.svg` is the one from `saaspro-dossier/reference/hero-stack.js`.

Redraw them after a change to a token, an icon, a count or `tools/build-docs.mjs` itself:

```bash
node tools/build-docs.mjs          # redraw docs/*.svg
node tools/build-docs.mjs --check  # exit 1 if a picture is stale
```

## Check a build

Serve the repo and open the page over http:

```bash
python3 -m http.server 8731 --bind 127.0.0.1
```

```
http://127.0.0.1:8731/saaspro-dossier/SaaS%20Pro%20Brand%20Book.html?v=<timestamp>
http://127.0.0.1:8731/saaspro-dossier/reference/Reference%20Sheet.html
http://127.0.0.1:8731/saaspro-dossier/ui_kits/orders/index.html
http://127.0.0.1:8731/saaspro-dossier/ui_kits/orders/index.html?theme=dark
```

A good build has:

- no errors in the console
- an empty `window.SaaSProDesignSystem_a02003.__errors`
- 55 components on `window.SaaSProDesignSystem_a02003` and 38 icons on `window.SPIcons`
- both themes: use the switch in the Brand Book, or add `?theme=dark` to any demo page

Stop the server when done.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| A component edit does not show | The page loads `_ds_bundle.js`, not the `.jsx` | `node tools/build-ds.mjs` |
| The Brand Book shows old components, icons or tokens | It carries its own copy of each | `node tools/brand-book.mjs build` |
| `brand-book.mjs build` stops and names a token | `brand-book/template.html` lacks a token that `tokens/*.css` defines | Add the token to the template |
| `build-ds.mjs` says a file "does not export function" | The manifest names a component its file does not export | Fix the name in `_ds_manifest.json` or in the `.jsx` |
| `brand-book.mjs unpack` refuses to run | `brand-book/` already holds an unpacked copy | Add `--force` to overwrite it |
| The page still looks stale after a rebuild | Browser cache. `?v=<timestamp>` covers the page, not the `.jsx` files the Reference Sheet loads | Turn the cache off in dev tools |
| A README picture shows an old count or color | `docs/*.svg` are built files | `node tools/build-docs.mjs` |
| One 404 in the console | `python3 -m http.server` has no favicon | Ignore it |
| Edits in an installed copy are gone | `install.sh` mirrors with `--delete` | Edit in this repo, then install again |

## Contributing

- Changes are made in `saas-pro-design` and arrive here through its `tools/variants.mjs`.
- Before a pull request, all three checks must pass: `node tools/build-ds.mjs --check`, `node tools/brand-book.mjs check` and `node tools/build-docs.mjs --check`.
- `DESIGN.md` is the source of truth. If a component and `DESIGN.md` disagree, fix one of them in the same change.

## License

[MIT](LICENSE). Copyright (c) 2026 Zerø Effort.

The MIT license covers the original work in this repo. A copy ships inside the skill as `saaspro-dossier/LICENSE.txt`, so installed copies carry it.

Third-party files keep their own licenses. Sources, checksums and versions are in `saaspro-dossier/vendor/README.md`.

| Part | Version | License |
|---|---|---|
| React, ReactDOM | 18.3.1 | MIT |
| Babel standalone | 7.29.0 | MIT |
| GSAP | 3.12.5 | GreenSock standard license, not MIT |
| Plus Jakarta Sans, JetBrains Mono | | SIL Open Font License 1.1. Subsets are embedded in `docs/*.svg`. |

The vendor scripts are used only by the demo pages. They are not part of the design system.

---

Copyright © 2026 Zerø Effort. Released under the [MIT License](LICENSE).
