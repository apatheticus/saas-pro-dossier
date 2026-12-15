# SaaS Pro Dossier — DESIGN.md

The visual standard for all SaaS Pro surfaces. Derived from the glassmorphic dashboard inspiration (`uploads/saaspro.jpg`). Grounded in WCAG 2.2 contrast requirements and platform conventions (Material elevation logic, Apple HIG glass-material usage), adapted to the brand.

**Version 2 (style A, "Evolve"), November 2026.** The shell, colors, type, controls and badges are the same as v1, so a v1 page still reads as SaaS Pro. What changed is inside the page: bigger card radius, grouped KPI panels, and a navy card with notched tabs that holds compact rows, a detail panel or a board. §8 is the page recipe, §9 is how to move a v1 page over. The reference page is `ui_kits/orders/`.

## 0. This theme: Dossier

SaaS Pro Dossier is SaaS Pro Design v2 with its own colors, corners and type. The sections below are SaaS Pro's rules with this theme's colors written in. Where one of them disagrees with this section, this section wins.

- **Text on brand is ink.** Orange carries `--text-on-brand` (`--ink-fixed`), never white. Orange as text or a thin line on paper uses `--brand-600`.
- **The top bar is ink** (`--fill-header`). Brand is for the things you act on: the primary button, the active route, the selected row.
- **Square.** Every radius is 0: the `--radius-*` tokens are all 0 and `--radius-max` caps any radius written by hand as `min(Npx, var(--radius-max))`. Circles use `--radius-round`, which is 0 here. Radio buttons and spinners stay round.
- **Ruled, not floating.** The four `--shadow-*` tokens draw nothing. `--border-subtle` and `--border-default` are solid ink, and control outlines are ink too. A page reads as a ruled sheet.
- **Numbered sections.** Card titles (`--font-title`), labels (`--font-label`) and badges (`--font-badge`) are JetBrains Mono capitals. Each card title gets its number from a CSS counter in page order (`01 /`, `02 /`); do not type it. The page title is 36px/800 Plus Jakarta Sans (`--display-scale`).
- **One loud color.** Orange is the only saturated color in the chrome. Sage, salmon, mustard, forest and archive red are for status and chart series.
- **No gradients.** Every `--grad-*` token is a flat fill, so `data-gradients` changes nothing. Stripes on bars are the one pattern.

## 1. Principles
1. **Numbers first.** The data is the interface. Type hierarchy exists to make KPIs legible in under a second.
2. **Two worlds, one page.** Light glass chrome + white KPI panels; dark navy cards for dense data (charts, tables, lists, boards). Inside a navy card, depth comes from two raised navy tones, never from a third card style.
3. **Color means something.** Gradients are optional. Use one only when the site's design calls for it, and then as identity (chrome, active states, icon chips), never decoration. Semantic colors are status only. Neutrals do the reading work.
4. **Soft physics.** Everything floats: wide ink-tinted shadows, generous radii, lift-on-hover. Nothing is harsh.
5. **Group, don't scatter.** Numbers that describe the same thing share one panel. A list and the thing you picked from it share one card.

## 2. Color
- Brand: signal orange `--brand-500 #F0641E` → a slate blue `--blue-500 #678AB4`; gradients, when used, run 135–150°.
- Gradients are opt-in. No surface requires one. At most one gradient surface per region; a set of icon tiles counts as one. Flat fallbacks: `--brand-500` for brand fills, `--surface-page` for the page. Components are flat by default: they paint `--fill-*` tokens (solid) and no glow. To opt a region in, add the `data-gradients` attribute to its wrapper; inside it the same components switch to gradient fills, colored glows, the chart area fade and the skeleton shimmer. Stops follow the text they carry: gradients under light text (brand, header, purple, navy) never run lighter than the flat fill, and gradients under dark text (coral, green, orange) never run darker, so every `--text-on-*` pairing that passes flat also passes in gradient mode.
- Neutral "ink" scale is paper-tinted; never use pure grays (#888) or pure black.
- Dark surfaces: `--navy-900 #171613` with white-alpha text (92% primary / 55% dim) and 12% white lines.
- Nested dark surfaces (v2): inside a navy card, rows, lanes, raised panels and the detail panel sit on `--surface-dark-raised` (navy-800); tiles and board cards sit on `--surface-dark-tile` (navy-700). Small text on those two uses `--navy-text-muted` (70% white). `--navy-text-dim` (55%) reaches 5.06:1 on navy-700 in this palette, so keep it to navy-900 and navy-800.
- Stripes and hatch (v2): `--stripe-brand` (light surfaces) and `--stripe-brand-dark` (navy) fill SegmentBars. Stripes are brand only and mean "share or progress", never a status. `--hatch-dark` with a dashed outline marks an empty slot.
- Accents (coral, green, orange, purple, teal) appear ONLY as: icon-tile fills, chart series, avatar fallbacks, soft-badge tints. Never page or card backgrounds.
- Contrast: body text ≥ 4.5:1 (ink-600 passes; muted text is `--text-muted`, ink-500, never ink-400 or lighter on a light surface; status colors used as text take `--success-text`, `--warning-text`, `--danger-text`, `--info-text`, while fills, dots and bars keep the base color); text and icons on a colored fill use that fill's `--text-on-*` token (white on navy and `--fill-danger`; `--ink-fixed` on brand, green, orange, coral and purple), ≥ 600 weight at ≥ 12px.
- Graphics (icons, chart lines, bars, status dots) need 3:1 against their surface. Teal, coral, orange, green and `--warning` only reach that on navy, so series in those colors go on dark cards. On light cards use brand, `--blue-500`, purple, `--success` or `--danger`. Tracks, grid lines and separators are decoration and exempt.
- Form controls: the outline of inputs, selects, checkboxes, radios, drop zones and off switches is `--border-control` (ink-400), 3:1 on every light surface. On navy it is `--border-control-dark` (45% white), 3:1 on navy-900, navy-800 and navy-700. `--border-default` stays for dividers and for buttons, which carry a label.
- Dark theme: set `data-theme="dark"` on `html`, or on any wrapper to make only that region dark. No component takes a theme prop: they read the tokens, and one block at the end of `tokens/colors.css` and one at the end of `tokens/spacing.css` redefine the ones that change. `theme.js` sets the attribute before first paint on the demo pages (`?theme=dark` in the URL, then the saved choice, then light).
  - What flips: the ink scale (`--ink-900` is still the strongest text and `--ink-050` the faintest fill), the page, card, raised, sunken, control and glass surfaces, the `-soft` fills (deep tints), `--brand-600` and the four `--*-text` status colors (light tints), `--brand-100`, `--brand-050`, `--blue-100`, the borders, the focus ring gap and the shadows (near-black and stronger).
  - What stays: `--brand-500` and the other fills, the accents, the status fills, the gradients, the navy tones and every `--text-on-*` color. A navy card is the same in both themes; on the dark page it is the brightest surface, so the two card worlds still read as two.
  - Surfaces are tokens, never `#fff`: cards `--surface-card`; modals, popovers, outline buttons and the active pill tab `--surface-raised`; text fields, selects, checkboxes, radios and the off switch `--surface-control`; glass `rgba(var(--glass-rgb), a)`; the tooltip `--surface-inverse` with `--text-on-inverse`. `#fff` is only for text on a brand, purple, navy or danger fill, for knobs and dots that sit on a fill, and for the white chip on a brand tab.
  - Text that sits on a coral, green, orange or warning fill, or on a white chip, is `--ink-fixed`: the light theme's ink-900, which does not flip. Brand-colored text on a surface is `--brand-600`, which flips; `--brand-700` is only for text on a white chip.
  - The contrast rules above hold in both themes. On the dark page and on dark cards every accent and status color reaches 3:1 as a graphic, so the "navy only" limit on teal, coral, orange, green and `--warning` is a light-theme limit.

## 3. Typography
- Family: Plus Jakarta Sans (400/500/600/700/800); JetBrains Mono 400/600 for IDs, amounts, counts, code.
- KPI numbers: 28–44px / 800 / -0.02em / tabular-nums. A number may carry a small dim unit (v2): the `$` before it or a short word after it, at 58% of the number's size, weight 500, `--text-muted`.
- Card titles: 14–15px/700. Labels: 12-13px/600. Body: 13-14px/400-500 at 1.55.
- Overlines: 11px/700, uppercase, +0.06–0.08em, `--text-muted` (ink-500).
- Dates in rows and cards: Plus Jakarta Sans with tabular-nums, not mono. Mono is for IDs, amounts and counts.
- Minimum text size 11px. Never letterspace lowercase body text.

## 4. Space, radius, elevation
- 4px base grid. Card padding 20–22px; card gutters 16–18px (dashboard grid 18).
- Radii: buttons/inputs 10px (search inputs included; they are not pills). **Cards and panels 24px (`--radius-card`; 18px in v1).** Raised panels and lanes inside a card 18px, tiles 14px, list rows 10px (`--radius-row`), board cards 12px, the notch 18px (`--radius-notch`), modals 24px, icon tiles ≈ 32% of size, pills 999px. The rule: each level in is one step smaller.
- Density (v2): a list row is `--row-h` 40px with a `--row-gap` of 4px, so about 44px a row. A two-line title grows the row; never shrink the text to hold the height. Leading tiles and avatars in rows are 26–28px. Controls inside rows and board cards are 30px high (`Select compact`, `IconButton size="sm"`).
- Shadows: `--shadow-md` resting card, `--shadow-lg` hover/overlay. Raised navy surfaces inside a card take no shadow; the tone change is the elevation. Gradient elements may add colored glow (`--shadow-glow-*`) — max one glowing element per region.
- Glass recipe (chrome only): rgba(255,255,255,0.55–0.72) + backdrop-blur(16–24px) + 1px rgba-white border + inset top highlight.

## 5. Components (canonical rules)
- **Button**: one `primary` per view; `glow` reserved for the hero CTA. Icons 15–16px leading. `dark` is the outline button on navy; `outline` (white) is the strongest button allowed inside a navy card.
- **Card**: light by default; `dark` for any chart, table, list or board. A full dark Card never sits inside another dark Card. Depth inside one comes from the raised tones, at most three levels: card (navy-900) → row, lane, raised panel or detail panel (navy-800) → tile or board card (navy-700).
- **KpiPanel** (v2): one panel for 2–4 numbers that describe the same thing, with an optional footer of SegmentBars under a hairline. It replaces a row of StatCards. **StatCard** stays for a lone KPI that carries its own sparkline or chart.
- **SegmentBar** (v2): label, value, striped brand fill. Use a grid of them for a timeline (weeks, key dates) or a split (by kind). Say what 100% means in the label or the heading above. Never recolor it by status; pair it with a Badge for that. The value is mono, which is right for counts and amounts; pass `date` when the value is a date, so it stays in Plus Jakarta Sans (§3). `bare` draws only the bar, with no label line, so it fits a ListRow cell; put its number beside it in mono.
- **AvatarStack** (v2): who or what is in a segment. Initials on solid accents, 28px, overlapping 4px. Text chips of 3 characters use 32px and do not overlap.
- **TabColumns** (v2): chunky rounded-top columns for 3–7 ordered categories with short names. The number sits on top of each column because heights are not zero-based. One column is brand-filled (the largest by default). Long names or more than 7 categories: use horizontal bars in a dark card instead.
- **NotchedCard** (v2): the navy card with a tab cutout in its top edge. Use it for the main list, table or board of a page; one per page region. Tabs are filters or views, 2–4 of them, 36px high, 10px radius; the active one is solid brand with a white count chip. The surface behind the card must be a flat color and `notchBg` must match it. Keep the title short so it clears the notch.
- **ListRow** (v2): the compact row for lists in a card. Title up to two lines, one dim subtitle line, an optional 26px leading IconTile that encodes a kind (never color alone: the icon differs too), then aligned cells. `selected` is solid brand and means "open in the detail panel". Give the header row and every data row the same `columns`. A cell may hold a Sparkline (about 64 to 72px wide, not animated, teal on navy and white on the selected row) or a `bare` SegmentBar. In a full-width list a row may open in place: set `expanded` with `selected` and put its DetailPanel right under the row. One row open at a time.
- **DetailPanel** and **Tile** (v2): the selected row in full, on navy-800 beside the list. Overline, title, a Badge line, then a 2 or 4 column grid of Tiles (one fact each), then SegmentBars for dates, then a footer strip with the actions. `Tile empty` (hatched, dashed) is the "nothing here yet" or "add" slot. Make the panel `sticky` when the list can outgrow it.
- **RaisedPanel** (v2): the plain raised panel inside a navy card, for a chart, a Stat, Tiles or SegmentBars that are not about a selected row. navy-800, 18px, no shadow, 12px between panels. Never nest one in another. ListRows and dark TabColumns are navy-800 themselves, so they sit straight on the card, never inside a RaisedPanel.
- **Stat** (v2): one number with its unit, label and change, without a card of its own. Use it as the headline of a RaisedPanel, a DetailPanel or a light Card. Two to four numbers about the same thing on a light surface are a KpiPanel. The arrow shows the direction; `good` says whether that is good news, so a falling refund rate is green with a down arrow.
- **BoardLane** and **BoardCard** (v2): a board lives inside a NotchedCard. Lanes are 240px, navy-800; cards are navy-700 with a title, one meta line and one controls row. The lane row scrolls sideways and is a focusable, labelled region. Show the count in every lane header. An empty lane shows the hatched placeholder.
- **IconTile**: colored chip + icon in the tile's `--text-on-*` color; use to give lists/statuses personality. Solid accent fill by default, gradient fill only when the design calls for it. One color family per list is fine; rainbow across a list is fine; random per-render color is not.
- **Table**: first column 600 weight; IDs/amounts mono; statuses always Badge, single word. Still right for plain read-only data. Use ListRow instead when rows carry tiles, controls or selection.
- **Badge**: soft bg + strong text; `dot` for live states and countdowns. On navy rows keep the same soft light badge. Stage names of several words are allowed in a `brand` Badge; statuses stay one word.
- **Select**: `dark` on navy; `compact` (30px) inside rows and board cards. Pass `aria-label` when there is no visible label.
- **Modal**: scrim rgba(23,22,19,0.45) + blur(6px); scale in on `--ease-enter`.
- **Toast**: glass, bottom-right stack, 8px gap; auto-dismiss 5s with countdown bar.
- **Sidebar**: active route = solid `--brand-500` pill; gradient pill + glow only when the design calls for it. **Topbar**: solid `--brand-500` by default; brand gradient only when the design calls for it. **Dock**: floating glass, solid tiles (gradient optional), spring hover.

## 6. Iconography
Lucide-style 1.75–2px stroke, round caps, 16/20/24px. Inside icon tiles they take the tile's `--text-on-*` color; currentColor elsewhere. No emoji, no filled icon fonts. (Stand-in set: `ui_kits/icons.js`.)

## 7. Accessibility
- Focus: always visible on keyboard focus. `--focus-ring` is a 2px gap in the page color (white in the light theme) plus a 2px `--brand-600` ring, so it reaches 3:1 on light, brand and navy surfaces. A `:focus-visible` rule in `tokens/colors.css` puts it on buttons, links and tabs; text fields and the slider thumb draw it themselves. Never `outline: none` alone.
- Keyboard: every form control is a Tab stop. Checkbox, Radio and Switch wrap a real, invisible `<input>`, so Space toggles and the arrow keys move within a radio group; the ring is drawn on the visible box. The FileUpload drop zone is a button: Enter or Space opens the file picker. A ListRow with `onClick` is a button (Enter and Space). Notch tabs are real buttons with `role="tab"` and `aria-selected`. A board's lane row is a focusable region so the arrow keys scroll it.
- High contrast: in forced-colors mode the browser drops fills and shadows. A block in `tokens/colors.css` redraws Checkbox, Switch and the Slider in system colors so checked, on and the filled part of the track stay visible; rings become solid outlines. Icons on a filled tile use `currentColor`, so they stay visible when the tile's fill is dropped.
- Text typed in a field and its placeholder both reach 4.5:1. On the brand top bar the glass search uses a navy tint (`rgba(23,22,19,0.3)`) under white text; a white tint there drops white text to about 3:1.
- Hit targets ≥ 32px dense UI, ≥ 44px touch surfaces. The 30px controls inside rows and board cards are the one exception, for pointer-first desktop lists; give them at least 6px of space between targets.
- Motion respects `prefers-reduced-motion` (see MOTION.md §6).
- Don't encode meaning in color alone — pair with icon, dot, or label. Dimming a passed date is allowed only beside the date itself, which still says when.

## 8. Page recipe (v2)
Top to bottom, inside the unchanged shell (brand Topbar, glass Sidebar, optional Dock):
1. **Head.** Page title (26px/800) with one muted line under it. Actions on the right; one `primary`.
2. **Top grid.** A KpiPanel (about 1.7fr) beside one supporting panel (1fr): a TabColumns card, or a dark Card of horizontal bars when the labels are long. 18px gap.
3. **Filter row.** A 15px/700 label, then 10px-radius controls 42px high. Skip it if the page has no filters.
4. **NotchedCard.** The page's main list, table or board. Tabs in the notch are the filters or views that used to sit above the table. Inside: a header ListRow, data ListRows, and either a DetailPanel beside them (list about 56%) or full-width rows, which may open in place.
5. **Foot of the card.** A dim count line on the left ("Showing 12 of 89"), a `dark` Button on the right.

Not every page needs every step. A settings form stays a light Card. An auth screen stays glass.

The kits show the recipe bent to fit other kinds of page:
- `ui_kits/orders/`: the recipe as written. A list with its DetailPanel.
- `ui_kits/dashboard/`: a cockpit. One KpiPanel, then a NotchedCard filled with RaisedPanels, Tiles and a short list. Its tabs switch the time range.
- `ui_kits/analytics/`: the list is the metrics. Pick a row and its chart and facts open in the DetailPanel.
- `ui_kits/customers/`: full-width rows with a usage bar and a trend. A row opens in place.
- `ui_kits/settings/`: a narrow NotchedCard is the index of areas, each row showing its current state. The form sits beside it in a light Card.
- `ui_kits/auth/`: the glass form, with one navy panel beside it as a preview.

## 9. Moving a v1 page to v2
- Free: cards and StatCards pick up the 24px radius from the token. Nothing else moves.
- Swap a row of 3–4 StatCards for one KpiPanel.
- Move the main table into a NotchedCard and turn segmented filters or a view switch above it into the notch tabs.
- Turn table rows into ListRows when they carry a badge, a tile, a control or a selection. Keep Table for plain data.
- If rows hid detail in extra lines (sources, long notes), move it to a DetailPanel.
- Check the page background behind a NotchedCard is flat. A gradient page needs `notchBg` set by hand or the notch moved to a flat band.
- Leave alone: the shell, 10px controls, 6px badges, 800-weight numbers, IconTile colors, the dock.
