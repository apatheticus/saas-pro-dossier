# SaaS Pro Dossier — MOTION.md

Motion standard for SaaS Pro. Based on Material Design motion durations/easing and disability-safe practice (WCAG 2.3.3 Animation from Interactions), tuned to the brand's "soft physics" feel.

## 1. Principles
1. **Inform, then delight.** Motion explains hierarchy (what appeared, where it came from). Playfulness is budgeted: springs only on small elements.
2. **Fast chrome, slow data.** Controls respond ≤ 360ms; data visualizations may take up to 1.6s (`--dur-hero`) to draw because they reward watching.
3. **One hero per view.** A single count-up or chart draw per screen; everything else enters quietly.

## 2. Tokens
| Token | Value | Use |
|---|---|---|
| --dur-instant | 200ms | press feedback, focus ring |
| --dur-fast | 360ms | hover, tooltip, tab switch |
| --dur-base | 560ms | entrances, toasts, modals |
| --dur-slow | 900ms | progress bars, layout shifts |
| --dur-hero | 1600ms | rings, gauges, count-ups |
| --ease-out | cubic-bezier(.16,1,.3,1) | hover, press, state changes |
| --ease-in-out | cubic-bezier(.65,0,.35,1) | loops, back-and-forth |
| --ease-spring | cubic-bezier(.34,1.56,.64,1) | toggles, chips, docks |
| --ease-draw | cubic-bezier(0,0,.58,1) | line and trend chart draws |
| --ease-enter | cubic-bezier(0,0,.58,1) | all entrances: fade-up, fade-in, scale-in, toast-in |

## 3. Patterns
- **Entrance**: fade-up 10px, `--dur-base --ease-enter`, stagger 40–60ms per sibling (keyframes `sp-fade-up`, `sp-scale-in`). Full-screen backdrops fade only (`sp-fade-in`, `--dur-base`).
- **Press**: scale(0.97) at `--dur-instant`. **Hover lift**: translateY(-2px) + shadow deepen at `--dur-fast`.
- **Charts**: lines draw via dash-offset at `--dur-hero --ease-draw` (`sp-draw`; set the dash to the line's real length); bars grow from baseline at `--dur-slow`, staggered 50ms (`sp-bar-grow`); rings/gauges sweep `--dur-hero`.
- **Counters**: ease-out-cubic count-up at `--dur-hero` (AnimatedCounter reads the token).
- **Loading**: spinner 0.9s linear; skeleton pulse 1.2s (`sp-pulse`); the gradient shimmer (`sp-shimmer`, 1.4s linear) only inside a `data-gradients` region; dots pulse 1.2s, staggered 160ms.
- **Toasts**: rise in from +12px (`sp-toast-in`, `--ease-enter`); countdown bar linear.
- **Ambient float** (`sp-float`, 3s): empty-state icons and marketing chips only — never data.

## 4. Choreography
Screen load order: chrome (instant) → cards stagger top-left → bottom-right → the one hero animation. Total settle < 2.4s.

## 5. Libraries
- CSS keyframes (in `tokens/motion.css`) cover 90% of cases — prefer them.
- **GSAP** for orchestrated sequences (stagger timelines, scroll reveals): `gsap.from('.card', { y: 22, opacity: 0, stagger: 0.08, ease: 'power3.out' })`. The hero of the Reference Sheet and the Brand Book is a worked example: `reference/hero-stack.js`.
- **three.js / WebGL** only for hero/marketing moments: brand-colored geometry, ambient rotation ≤ 0.02 rad/frame, always behind content, never on data screens.

## 6. Reduced motion
Under `prefers-reduced-motion: reduce`: disable float/shimmer loops and WebGL rotation; entrances become opacity-only; counters and charts render final state immediately. Never rely on motion to convey status.

`tokens/motion.css` carries the rule, so every page that loads the tokens gets it: the loop keyframes stand still, the entrance keyframes keep only their fade, `sp-draw` and `sp-bar-grow` start at their end state, and every CSS transition jumps to its end. Not covered: keyframes of your own, and motion run by script (GSAP, `requestAnimationFrame`). Check the setting there, as `AnimatedCounter` and `reference/hero-stack.js` do.
