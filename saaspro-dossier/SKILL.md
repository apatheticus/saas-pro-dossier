---
name: saaspro-dossier
description: Use this skill to generate well-branded interfaces and assets for SaaS Pro Dossier (the SaaS Pro design system as a printed intelligence briefing: ink on warm paper, signal orange, square corners), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
license: MIT
---

Read the `readme.md` file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

This is v2 of the system (style A). For a new page, start from the recipe in `DESIGN.md` §8 and the reference page `ui_kits/orders/`. For an app already on v1, follow `DESIGN.md` §9.

The system has a light and a dark theme. Dark is one attribute, `data-theme="dark"`, on `html` or on a wrapper; the components do not change. Build every page so it works in both: take surfaces and text from the tokens and never paint a surface `#fff` (`DESIGN.md` §2, "Dark theme").

Key files: `readme.md` (foundations + index), `DESIGN.md` (visual standard), `MOTION.md` (motion standard), `styles.css` → `tokens/` (CSS custom properties, light and dark), `theme.js` (sets the theme on the demo pages), `components/` (React primitives), `ui_kits/` (6 full screens), `reference/Reference Sheet.html` (everything on one page).
