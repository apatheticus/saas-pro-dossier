#!/usr/bin/env node
// Unpacks and repacks saaspro-dossier/SaaS Pro Dossier Brand Book.html.
//
// The Brand Book is one self-contained HTML file: a small loader page, then four data blocks.
//   __bundler/manifest       JSON, uuid -> { mime, compressed, data }. data is base64, gzip under it when compressed.
//   __bundler/ext_resources  JSON, empty
//   __bundler/page_order     JSON, empty
//   __bundler/template       a JSON string holding the real page; it points at manifest entries by uuid.
// Its JSX sources live nowhere else, so this script turns the file into a folder of plain files and back.
//
// Usage: node tools/brand-book.mjs <command> [options]
//   unpack  HTML -> working folder.              --from <html>  --to <dir>  --force (overwrite the folder)
//   sync    Rebuild generated/ds-bundle.js and generated/icons.js in the folder from the design system.
//           Stops if template.html lacks a token that tokens/*.css defines.
//                                                --dir <dir>  --ds <design system root>
//   pack    Working folder -> HTML.              --dir <dir>  --out <html>  --cold (re-encode every entry)
//   build   sync, then pack.
//   check   Unpack to a temp folder, pack it again, and compare with the source, byte for byte.
//                                                --from <html>
//
// Working folder (default: brand-book/ at the repo root):
//   index.json       one line per manifest entry: uuid, mime, compressed, file, sha256 of the unpacked content
//   shell.html       the loader page, with a {{bundler:<name>}} mark where each data block goes
//   template.html    the real page. Token CSS is inline here: edit it by hand when tokens/*.css change.
//   src/bb-*.jsx     the six Brand Book parts (edit these)
//   generated/       ds-bundle.js and icons.js. "sync" overwrites both. Do not edit.
//   .cache/          the encoded entries as unpacked, reused when a file is unchanged (ignored by git; pack also
//                    reuses the encodings in the HTML it replaces, so the cache is not needed after a clone)
//   original/, review/   scratch folders for a backup and before/after shots while the Brand Book is being changed (ignored by git)
// After editing: node tools/build-ds.mjs && node tools/brand-book.mjs build, then open the HTML over http and check
// the console and window.SaaSProDesignSystem_a02003.__errors (both must be empty).
// Vendor scripts and fonts are identical to the files in saaspro-dossier/, so index.json points at those.
//
// The bundle in the Brand Book is not saaspro-dossier/_ds_bundle.js. It is the same build with the six
// Brand Book parts compiled in as well (under the names reference/bb-*.jsx), which is why it is bigger.
import { createHash } from 'node:crypto';
import { gunzipSync, gzipSync } from 'node:zlib';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, mkdtempSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { buildBundle, defaultExtras, dsRoot } from './build-ds.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_HTML = join(dsRoot, 'SaaS Pro Dossier Brand Book.html');
const DEFAULT_DIR = join(repo, 'brand-book');
const BLOCKS = ['manifest', 'ext_resources', 'page_order', 'template'];
// Order the parts are compiled into the bundle. The page loads them in the order template.html lists them.
const BB_PARTS = ['bb-core.jsx', 'bb-components-a.jsx', 'bb-components-b.jsx', 'bb-foundations.jsx', 'bb-motion.jsx', 'bb-patterns.jsx'];
const BUNDLE_FILE = 'generated/ds-bundle.js';
const ICONS_FILE = 'generated/icons.js';
const SAFE_CLOSE = '<' + String.fromCharCode(92) + 'u002F'; // "</" is written this way inside the template block

const args = process.argv.slice(2);
const cmd = args[0];
const opt = name => { const i = args.indexOf('--' + name); return i > -1 ? args[i + 1] : undefined; };
const flag = name => args.includes('--' + name);
const sha256 = buf => createHash('sha256').update(buf).digest('hex');
const mark = name => '{{bundler:' + name + '}}';
const openTag = name => '<script type="__bundler/' + name + '">';

function splitHtml(html) {
  const blocks = {};
  let shell = html;
  for (const name of BLOCKS) {
    const a = shell.indexOf(openTag(name));
    if (a < 0) throw new Error('block not found: ' + name);
    const start = a + openTag(name).length;
    const end = shell.indexOf('</script>', start);
    const body = shell.slice(start, end);
    if (!body.startsWith('\n') || !body.endsWith('\n  ')) throw new Error('unexpected whitespace around block: ' + name);
    blocks[name] = body.slice(1, -3);
    shell = shell.slice(0, start) + mark(name) + shell.slice(end);
  }
  return { shell, blocks };
}

function unpack(htmlPath, dir, { force = false, quiet = false } = {}) {
  if (existsSync(join(dir, 'index.json')) && !force) throw new Error(dir + ' already holds an unpacked Brand Book. Edits there would be lost. Pass --force to overwrite.');
  const { shell, blocks } = splitHtml(readFileSync(htmlPath, 'utf8'));
  const manifest = JSON.parse(blocks.manifest);
  const template = JSON.parse(blocks.template);
  for (const d of ['src', 'generated', '.cache']) mkdirSync(join(dir, d), { recursive: true });

  // Files that already live in the design system, by content hash.
  const shared = {};
  for (const sub of ['vendor', 'fonts', 'reference']) for (const f of readdirSync(join(dsRoot, sub))) shared[sha256(readFileSync(join(dsRoot, sub, f)))] = join(dsRoot, sub, f);

  const decoded = Object.entries(manifest).map(([uuid, e]) => {
    const raw = Buffer.from(e.data, 'base64');
    return { uuid, e, buf: e.compressed ? gunzipSync(raw) : raw };
  });
  // The bundle's header names every source compiled into it, with a hash. That is how the parts get their names back.
  const names = {};
  for (const d of decoded) {
    const m = d.buf.subarray(0, 15).toString() === '/* @ds-bundle: ' && d.buf.toString('utf8').match(/^\/\* @ds-bundle: (.*?) \*\/\n/);
    if (!m) continue;
    names[sha256(d.buf)] = BUNDLE_FILE;
    for (const [path, h] of Object.entries(JSON.parse(m[1]).sourceHashes)) {
      if (path.startsWith('reference/bb-')) names[h] = 'src/' + path.slice('reference/'.length);
      if (path === 'ui_kits/icons.js') names[h] = ICONS_FILE;
    }
  }
  const entries = decoded.map(({ uuid, e, buf }) => {
    const hash = sha256(buf);
    let file;
    if (shared[hash]) file = relative(dir, shared[hash]);
    else {
      file = names[hash] || names[hash.slice(0, 12)] || 'src/' + uuid + (e.mime.includes('javascript') ? '.js' : '.bin');
      writeFileSync(join(dir, file), buf);
    }
    writeFileSync(join(dir, '.cache', uuid + '.b64'), e.data);
    return { uuid, mime: e.mime, compressed: e.compressed, file, sha256: hash };
  });
  writeFileSync(join(dir, 'index.json'), '{\n"ext_resources": ' + blocks.ext_resources + ',\n"page_order": ' + blocks.page_order + ',\n"entries": [\n' + entries.map(e => '  ' + JSON.stringify(e)).join(',\n') + '\n]\n}\n');
  writeFileSync(join(dir, 'shell.html'), shell);
  writeFileSync(join(dir, 'template.html'), template);
  writeFileSync(join(dir, '.gitignore'), '.cache/\noriginal/\nreview/\n');
  if (!quiet) {
    console.log('unpacked ' + entries.length + ' entries to ' + dir);
    for (const e of entries) if (!e.file.startsWith('..')) console.log('  ' + e.uuid.slice(0, 8) + '  ' + e.file);
    console.log('  ' + entries.filter(e => e.file.startsWith('..')).length + ' entries point at files in saaspro-dossier/ (vendor, fonts)');
  }
  return entries;
}

// template.html carries its own copy of the token CSS. A token that exists in tokens/*.css but not there renders as nothing.
function missingTokens(dir, ds) {
  const template = readFileSync(join(dir, 'template.html'), 'utf8');
  const names = new Set();
  for (const f of readdirSync(join(ds, 'tokens'))) for (const m of readFileSync(join(ds, 'tokens', f), 'utf8').matchAll(/^\s*(--[a-z0-9-]+)\s*:/gm)) names.add(m[1]);
  return [...names].filter(n => !template.includes(n + ':'));
}

function sync(dir, ds) {
  const missing = missingTokens(dir, ds);
  if (missing.length) throw new Error('template.html is missing ' + missing.length + ' token(s) from ' + join(ds, 'tokens') + ': ' + missing.join(', ') + '. Copy them into its <style> block.');
  const parts = BB_PARTS.filter(n => existsSync(join(dir, 'src', n)));
  if (parts.length !== BB_PARTS.length) throw new Error('missing Brand Book parts in ' + join(dir, 'src'));
  const { code, components } = buildBundle({ root: ds, extras: [...parts.map(n => ({ path: 'reference/' + n, file: join(dir, 'src', n) })), ...defaultExtras] });
  writeFileSync(join(dir, BUNDLE_FILE), code);
  copyFileSync(join(ds, 'ui_kits', 'icons.js'), join(dir, ICONS_FILE));
  console.log('synced ' + BUNDLE_FILE + ' (' + components + ' components + ' + parts.length + ' parts, ' + Buffer.byteLength(code) + ' bytes) and ' + ICONS_FILE);
}

function pack(dir, outPath, { cold = false, quiet = false } = {}) {
  const index = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'));
  const template = readFileSync(join(dir, 'template.html'), 'utf8');
  // Inside a script block, "<!--" followed by "<script" stops "</script>" from closing it. The format has no escape for that.
  if (template.includes('<!--')) throw new Error('template.html must not contain an HTML comment');
  // An entry whose content has not changed keeps the encoding it already has: first from the file being
  // replaced, then from .cache/. So a rebuild only changes the bytes of what was edited, on any machine.
  let previous = {};
  if (!cold && existsSync(outPath)) { try { previous = JSON.parse(splitHtml(readFileSync(outPath, 'utf8')).blocks.manifest); } catch (e) { previous = {}; } }
  const manifest = {};
  let reused = 0;
  for (const e of index.entries) {
    const buf = readFileSync(join(dir, e.file));
    if (!template.includes(e.uuid)) throw new Error('template.html no longer refers to ' + e.uuid + ' (' + e.file + ')');
    const cache = join(dir, '.cache', e.uuid + '.b64');
    const old = previous[e.uuid];
    let data;
    if (old && old.compressed === e.compressed) {
      const raw = Buffer.from(old.data, 'base64');
      if ((e.compressed ? gunzipSync(raw) : raw).equals(buf)) data = old.data;
    }
    if (!data && !cold && sha256(buf) === e.sha256 && existsSync(cache)) data = readFileSync(cache, 'utf8');
    if (data) reused++;
    else data = (e.compressed ? gzipSync(buf, { level: 9 }) : buf).toString('base64');
    manifest[e.uuid] = { mime: e.mime, compressed: e.compressed, data };
  }
  const blocks = {
    manifest: JSON.stringify(manifest),
    ext_resources: JSON.stringify(index.ext_resources),
    page_order: JSON.stringify(index.page_order),
    template: JSON.stringify(template).split('</').join(SAFE_CLOSE),
  };
  let html = readFileSync(join(dir, 'shell.html'), 'utf8');
  for (const name of BLOCKS) {
    if (html.split(mark(name)).length !== 2) throw new Error('shell.html needs exactly one ' + mark(name));
    html = html.replace(mark(name), () => '\n' + blocks[name] + '\n  ');
  }
  writeFileSync(outPath, html);
  if (!quiet) console.log('packed ' + index.entries.length + ' entries (' + reused + ' unchanged, ' + (index.entries.length - reused) + ' re-encoded) to ' + outPath + ' (' + Buffer.byteLength(html) + ' bytes)');
}

// What a browser would get: every entry decoded, plus the template and the loader page.
function contents(htmlPath) {
  const { shell, blocks } = splitHtml(readFileSync(htmlPath, 'utf8'));
  const out = { shell: sha256(shell), template: sha256(JSON.parse(blocks.template)), ext_resources: blocks.ext_resources, page_order: blocks.page_order };
  for (const [uuid, e] of Object.entries(JSON.parse(blocks.manifest))) {
    const raw = Buffer.from(e.data, 'base64');
    out[uuid] = e.mime + ' ' + e.compressed + ' ' + sha256(e.compressed ? gunzipSync(raw) : raw);
  }
  return JSON.stringify(out);
}

function check(htmlPath) {
  const tmp = mkdtempSync(join(tmpdir(), 'brand-book-check-'));
  try {
    unpack(htmlPath, join(tmp, 'work'), { quiet: true });
    pack(join(tmp, 'work'), join(tmp, 'warm.html'), { quiet: true });
    pack(join(tmp, 'work'), join(tmp, 'cold.html'), { cold: true, quiet: true });
    const same = readFileSync(htmlPath).equals(readFileSync(join(tmp, 'warm.html')));
    const coldSame = contents(htmlPath) === contents(join(tmp, 'cold.html'));
    console.log((same ? 'OK   ' : 'FAIL ') + 'unpack then pack gives the same file, byte for byte (sha256 ' + sha256(readFileSync(htmlPath)).slice(0, 16) + ')');
    console.log((coldSame ? 'OK   ' : 'FAIL ') + 'with every entry re-encoded, each one still decodes to the same content');
    return same && coldSame;
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

const dir = resolve(opt('dir') || opt('to') || DEFAULT_DIR);
const ds = resolve(opt('ds') || dsRoot);
if (cmd === 'unpack') unpack(resolve(opt('from') || DEFAULT_HTML), dir, { force: flag('force') });
else if (cmd === 'sync') sync(dir, ds);
else if (cmd === 'pack') pack(dir, resolve(opt('out') || DEFAULT_HTML), { cold: flag('cold') });
else if (cmd === 'build') { sync(dir, ds); pack(dir, resolve(opt('out') || DEFAULT_HTML), { cold: flag('cold') }); }
else if (cmd === 'check') process.exit(check(resolve(opt('from') || DEFAULT_HTML)) ? 0 : 1);
else { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).map(l => l.slice(3)).join('\n')); process.exit(cmd ? 1 : 0); }
