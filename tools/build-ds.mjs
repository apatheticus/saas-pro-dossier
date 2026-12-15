#!/usr/bin/env node
// Rebuilds saaspro-dossier/_ds_bundle.js from the component sources.
// Usage: node tools/build-ds.mjs [--check]
//   --check  builds in memory and reports whether the bundle on disk is up to date (exit 1 if not).
// The bundle wraps every component listed in _ds_manifest.json, then the two Reference Sheet files and the icon set.
// JSX is compiled with the vendored Babel (saaspro-dossier/vendor/babel.min.js), so no install is needed.
// tools/brand-book.mjs imports buildBundle to make the Brand Book's own, bigger bundle.
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const dsRoot = join(dirname(fileURLToPath(import.meta.url)), '..', 'saaspro-dossier');
export const defaultExtras = ['reference/ref-components.jsx', 'reference/ref-foundations.jsx', 'ui_kits/icons.js'];

// extras: files compiled in after the components. Each is a path under root, or { path, file } where
// path is the name written into the bundle and file is where to read it from.
// Sections keep the order given; the hash list in the header is sorted by path, as the original exporter did.
export function buildBundle({ root = dsRoot, extras = defaultExtras } = {}) {
  const Babel = createRequire(import.meta.url)(join(root, 'vendor', 'babel.min.js'));
  const manifest = JSON.parse(readFileSync(join(root, '_ds_manifest.json'), 'utf8'));
  const ns = manifest.namespace;
  const compile = src => Babel.transform(src, { presets: [['react', { runtime: 'classic' }]], sourceType: 'script', babelrc: false, configFile: false, compact: false, comments: true }).code;
  const wrap = (path, code) => '// ' + path + '\ntry { (() => {\n' + code + '\n})(); } catch (e) { __ds_ns.__errors.push({ path: ' + JSON.stringify(path) + ', error: String((e && e.message) || e) }); }\n';
  const sha = src => createHash('sha256').update(src).digest('hex').slice(0, 12);

  const hashes = {};
  const parts = [];
  for (const c of manifest.components) {
    const src = readFileSync(join(root, c.sourcePath), 'utf8');
    hashes[c.sourcePath] = sha(src);
    const names = [...src.matchAll(/^export function (\w+)/gm)].map(m => m[1]);
    if (!names.includes(c.name)) throw new Error(c.sourcePath + ' does not export function ' + c.name);
    const code = compile(src.replace(/^export function /gm, 'function '));
    parts.push(wrap(c.sourcePath, code + '\nObject.assign(__ds_scope, { ' + names.join(', ') + ' });'));
  }
  const extraHashes = {};
  for (const e of extras) {
    const path = typeof e === 'string' ? e : e.path;
    const src = readFileSync(typeof e === 'string' ? join(root, e) : e.file, 'utf8');
    extraHashes[path] = sha(src);
    parts.push(wrap(path, compile(src)));
  }
  for (const p of Object.keys(extraHashes).sort()) hashes[p] = extraHashes[p];
  const header = { format: 4, namespace: ns, components: manifest.components.map(c => ({ name: c.name, sourcePath: c.sourcePath })), sourceHashes: hashes, inlinedExternals: [], unexposedExports: [] };
  const code = '/* @ds-bundle: ' + JSON.stringify(header) + ' */\n\n(() => {\n\nconst __ds_ns = (window.' + ns + ' = window.' + ns + ' || {});\n\nconst __ds_scope = {};\n\n(__ds_ns.__errors = __ds_ns.__errors || []);\n\n'
    + parts.join('\n') + '\n' + manifest.components.map(c => '__ds_ns.' + c.name + ' = __ds_scope.' + c.name + ';\n').join('\n') + '\n})();\n';
  return { code, components: manifest.components.length };
}

const isMain = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const { code: out, components } = buildBundle();
  const target = join(dsRoot, '_ds_bundle.js');
  if (process.argv.includes('--check')) {
    const same = readFileSync(target, 'utf8') === out;
    console.log(same ? 'bundle is up to date' : 'bundle is STALE: run node tools/build-ds.mjs');
    process.exit(same ? 0 : 1);
  }
  if (process.argv.includes('--stdout')) process.stdout.write(out);
  else { writeFileSync(target, out); console.log('wrote ' + target + ' (' + out.length + ' chars, ' + components + ' components)'); }
}
