import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { supportedLanguages, translationCatalogs } from '../src/scripts/i18n.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const entityMap = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  bull: '•',
  rarr: '→',
  copy: '©',
  mdash: '—',
  ndash: '–',
  middot: '·',
};
const runtimeStrings = [
  'Muted',
  'Unmute',
  'Volume {percent}%',
  'Sound: Muted',
  'Sound: {percent}%',
  '⚠️ Possible Chatter Detected ({interval}ms)',
  'Clean registration &bull; {interval}ms delta',
  'Clean registration &bull; Verified',
  'Hardware Active',
  'Press any key to inspect recent inputs',
  'None',
  'All keys verified',
  '⚠️ Possible chatter detected on [{displayKey}] ({interval}ms)',
  'Test session cleared. Press any key to begin.',
  'Press keys across your keyboard to create a diagnostic report.',
  'Export diagnostic report',
  'Diagnostic report downloaded.',
  'Possible chatter: {displayKey} was released and pressed again within 25 ms ({interval} ms); auto-repeat is ignored. Suspected chatter, not proof of failure.',
  'Diagnostic report summary copied to clipboard.',
  'Clipboard error. Please use Export diagnostic report.',
  'Resume',
  'Pause',
  'HEALTHY / PASS',
  'ATTENTION / CHATTER DETECTED',
  'Verified JSON proof certificate downloaded.',
  '=== REAL KEYBOARD TESTER DIAGNOSTIC PROOF === Status: {hardwareStatus} Layout: {testedLayout} ({coveragePercent} tested) Max Rollover (NKRO): {maxSimultaneousRollover} keys Chatter / Bounce Flags: {chatterOrBounceEvents} Avg key interval: {averageLatency} ms Verified At: {timestampUtc}',
  'Avg key interval: N/A',
  'Clean diagnostic proof summary copied to clipboard.',
  'Clipboard error. Please use Export JSON Proof.',
  'No keys currently held. Press multiple keys now!',
  'Full NKRO Confirmed',
  'True NKRO',
  '6KRO Matrix Verified',
  '6KRO / Standard',
  '{peak} Keys Registered',
  '✅ Combination PASSED!',
  'Please check the required fields and correct any invalid values.',
  'Your form changed. Prepare a new draft to include the updates. Nothing has been sent.',
  'Name: {name}',
  'Email: {email}',
  'Optional details (review and remove personal information before posting):',
  'None provided',
  'Draft prepared in this page only. It has not been sent; review it before copying or posting.',
  'Draft copied to your clipboard. It has not been sent; you still need to review and post it yourself.',
  'Automatic copying is unavailable. The draft is selected; copy it manually. It has not been sent.',
  'Standard (0)',
  'Left (1)',
  'Right (2)',
  'Numpad (3)',
  'Key: "{key}"',
  'e.code: "{code}"',
  'Stream cleared. Press keys to inspect...',
  'Copied JSON!',
  'Could not copy JSON.',
  'Switch to light mode',
  'Switch to dark mode',
  'Light mode',
  'Dark mode',
  'Unlock position',
  'Cherry MX Red (Linear)',
  'Cherry MX Brown (Tactile)',
  'Cherry MX Black (Heavy)',
  'Sound Off',
  'Sound On',
];
const normalizedRuntimeStrings = runtimeStrings.map((value) => value.replace(/\s+/g, ' ').trim());

function decodeHtml(value) {
  return value
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, name) => {
      if (name[0] === '#') {
        const code = name[1].toLowerCase() === 'x'
          ? Number.parseInt(name.slice(2), 16)
          : Number.parseInt(name.slice(1), 10);
        return String.fromCodePoint(code);
      }
      return entityMap[name] ?? entity;
    })
    .replace(/\u00a0/g, ' ');
}

function normalize(value) {
  return decodeHtml(value).replace(/\s+/g, ' ').trim();
}

function placeholderNames(value) {
  return [...value.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)]
    .map((match) => match[1])
    .sort();
}

function isIntentionalEnglish(key) {
  if (!key || /^[\d\s.,%+–—:/#_()<>\[\]-]+$/.test(key)) return true;
  if (!key.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').trim()) return true;
  if (!/[\p{L}]/u.test(key.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ''))) return true;
  if (/^\p{Regional_Indicator}+$/u.test(key)) return true;
  if (/^(?:\d+ keys?|\d+ events?|\d+ characters?|\d+ \/ \d+ characters|EN|[A-Z]{2,5})$/.test(key)) return true;
  if (/^[A-Z]$/.test(key) || /^F\d{1,2}$/.test(key)) return true;
  if (/^(?:Enter|Esc|Escape|Shift|Control|Ctrl|Alt|Meta|Cmd|Win|Space|Tab|Backspace|Delete|Home|End|PageUp|PageDown|Arrow(?:Up|Down|Left|Right)|NumLock|CapsLock|ScrollLock|PrintScreen|Pause|Insert|ContextMenu)$/i.test(key)) return true;
  if (/^(?:Keyboard Tester|ANSI|ISO|NKRO|6KRO|WPM|JSON|DOM|W3C|HID|USB|MIDI|QMK|VIA|VIAL|ZMK|RMA|API|FPS|MOBA|DAW|PCB|cN|ms|mm|Hz|DPI|Mac|Windows|ChromeOS|Linux|Web Audio|KeyboardEvent\.(?:code|key)|event\.(?:code|key|location|repeat)|Real Keyboard Tester|GitHub|Google Fonts|Cherry MX(?: (?:Blue|Red|Brown|Black))?|Razer|Corsair|Logitech G|SteelSeries|Apple|Chromebook|QWERTY|WASD|QMK\/VIA|AltGr)$/i.test(key)) return true;
  if (/^(?:English|Español|Français|Deutsch|日本語|中文|Português|Italiano|한국어|العربية|हिन्दी)$/.test(key)) return true;
  return false;
}

async function findHtmlFiles(directory) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await findHtmlFiles(entryPath));
    else if (entry.isFile() && entry.name.endsWith('.html')) found.push(entryPath);
  }
  return found;
}

function extractSourceStrings(html) {
  const strings = new Set();
  const visibleHtml = html.replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  for (const match of visibleHtml.matchAll(/>([^<>]+)(?=<|$)/g)) {
    const key = normalize(match[1]);
    if (key) strings.add(key);
  }

  for (const match of visibleHtml.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    const name = tag.match(/\bname=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    const property = tag.match(/\bproperty=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (name !== 'description' && !/^(?:og|twitter):(?:title|description|image:alt)$/.test(property ?? '')) continue;
    const content = tag.match(/\bcontent=["']([^"']*)["']/i)?.[1];
    const key = content && normalize(content);
    if (key) strings.add(key);
  }

  for (const match of visibleHtml.matchAll(/\b(?:aria-label|aria-description|title|placeholder|alt)=["']([^"']+)["']/gi)) {
    const key = normalize(match[1]);
    if (key) strings.add(key);
  }
  return strings;
}

const htmlFiles = await findHtmlFiles(dist);
if (!htmlFiles.length) {
  console.error('No built HTML found. Run npm run build first.');
  process.exitCode = 1;
} else {
  const pageStrings = [];
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    pageStrings.push({ file: path.relative(dist, file), strings: extractSourceStrings(html) });
  }
  pageStrings.push({
    file: '[runtime]',
    strings: new Set(normalizedRuntimeStrings),
  });

  const requestedLocale = process.argv.slice(2).find((argument) => !argument.startsWith('--'));
  const showLongOnly = process.argv.includes('--long');
  const verbose = process.argv.includes('--verbose');
  const jsonMode = process.argv.includes('--json');
  const locales = requestedLocale
    ? supportedLanguages.filter((language) => language === requestedLocale)
    : supportedLanguages;
  if (requestedLocale && !locales.length) {
    console.error(`Unsupported locale: ${requestedLocale}`);
    process.exitCode = 1;
  }
  let totalMissing = 0;
  const missingByLocale = {};
  for (const language of locales) {
    if (language === 'en') continue;
    const missing = new Map();
    const catalog = translationCatalogs[language] ?? {};
    for (const page of pageStrings) {
      for (const key of page.strings) {
        if (isIntentionalEnglish(key) || catalog[key] || /^\d+ keys?$/.test(key) || /^\d+ events?$/.test(key) || /^\d+ characters?$/.test(key) || /^\d+ \/ \d+ characters$/.test(key)) continue;
        const routes = missing.get(key) ?? [];
        routes.push(page.file);
        missing.set(key, routes);
      }
    }

    totalMissing += missing.size;
    const placeholderMismatches = normalizedRuntimeStrings.filter((key) => {
      const translated = catalog[key];
      if (!translated) return false;
      const sourceNames = placeholderNames(key);
      if (!sourceNames.length) return false;
      return JSON.stringify(sourceNames) !== JSON.stringify(placeholderNames(translated));
    });
    totalMissing += placeholderMismatches.length;
    missingByLocale[language] = [...missing.keys()];
    if (jsonMode) continue;

    console.log(`${language}: ${missing.size} untranslated source strings`);
    if (placeholderMismatches.length) {
      console.log(`${language}: ${placeholderMismatches.length} translation templates have mismatched placeholders`);
      for (const key of placeholderMismatches) console.log(`  ${key}`);
    }
    const displayed = [...missing.entries()]
      .filter(([key]) => !showLongOnly || key.length >= 70)
      .sort(([a], [b]) => a.localeCompare(b));
    for (const [key, routes] of displayed.slice(0, verbose ? 60 : 5)) {
      console.log(`  ${key} [${[...new Set(routes)].join(', ')}]`);
    }
    const shown = verbose ? 60 : 5;
    if (displayed.length > shown) console.log(`  …and ${displayed.length - shown} more`);
  }

  if (jsonMode) {
    console.log(JSON.stringify(missingByLocale, null, 2));
  }

  if (totalMissing) {
    if (!jsonMode) {
      console.error(`Coverage incomplete: ${totalMissing} locale/string gaps remain.`);
      process.exitCode = 1;
    }
  } else if (!jsonMode) {
    console.log('All rendered text and selected accessibility/metadata strings are covered.');
  }
}
