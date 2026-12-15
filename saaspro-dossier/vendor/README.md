# vendor

Third-party scripts used only by the demo pages (component cards, UI kits, Reference Sheet), saved locally so the pages run offline.
They are not part of the design system: production code should use its own React build.

| File | Came from | Bytes | Check | License |
|---|---|---|---|---|
| `react.development.js` | https://unpkg.com/react@18.3.1/umd/react.development.js | 109931 | `sha384-hD6/rw4ppMLGNu3tX5cjIb+uRZ7UkRJ6BPkLpg4hAu/6onKUg4lLsHAs9EBPT82L` (matches the fingerprint in the page tags) | MIT |
| `react-dom.development.js` | https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js | 1080227 | `sha384-u6aeetuaXnQ38mYT8rp6sbXaQe3NL9t+IBXmnYxwkUI2Hw4bsp2Wvmx4yRQF1uAm` (matches the fingerprint in the page tags) | MIT |
| `babel.min.js` | https://unpkg.com/@babel/standalone@7.29.0/babel.min.js | 3137752 | `sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y` (matches the fingerprint in the page tags) | MIT |
| `gsap.min.js` | https://unpkg.com/gsap@3.12.5/dist/gsap.min.js | 72214 | `sha384-g4NTh/Iv5PPU4xPyhEWqPcwtNXOvdaDI8LLnyYfyNZOjKJeYQyjzQ9X5275eBjpt` (no fingerprint in the page tags; version string checked) | GreenSock standard license (see header in file) |

Fonts live in `../fonts/` (Plus Jakarta Sans and JetBrains Mono, both SIL Open Font License 1.1).
