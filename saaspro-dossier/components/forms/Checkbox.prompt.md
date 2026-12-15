Brand-filled checkbox (solid `--brand-500`). Flat by default; inside a `data-gradients` region it switches to the gradient.

\`\`\`jsx
<Checkbox label="Email me weekly reports" defaultChecked />
\`\`\`

Keyboard: a Tab stop; Space toggles. A real \`<input type="checkbox">\` sits invisibly on the box, and the focus ring is drawn on the box.

High-contrast mode: the checked state is redrawn in system colors by a rule in \`tokens/colors.css\` (class \`sp-check\`).
