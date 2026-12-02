import { readFileSync } from 'node:fs';

const theme = readFileSync(new URL('../src/styles/theme.css', import.meta.url), 'utf8');
const themeColor = (name) => {
  const value = theme.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
  if (!value) throw new Error(`Missing theme color: ${name}`);
  return value;
};

const pairs = [
  ['Panel title / warm panel', themeColor('--color-text-primary'), themeColor('--warm-200'), 4.5],
  ['Panel secondary text / warm panel', themeColor('--color-text-muted'), themeColor('--warm-200'), 4.5],
  ['Dark panel title / dark panel', '#FFFFFF', '#1C455D', 4.5],
  ['Dark panel secondary text / dark panel', '#B8D5DF', '#1C455D', 4.5],
  ['Shared error text / error surface (both themes)', themeColor('--status-danger'), themeColor('--status-danger-surface'), 4.5],
  ['Primary text / aqua canvas', '#102F42', '#59A3C2', 4.5],
  ['Secondary text / aqua canvas', '#102F42', '#59A3C2', 4.5],
  ['Primary action text / milk apricot', '#102F42', '#F3E5D8', 4.5],
  ['Primary action text / warm white hover', '#102F42', '#FFFAF6', 4.5],
  ['Secondary action text / milk apricot', '#16394C', '#F3E5D8', 4.5],
  ['Coral text / aqua section', '#97482F', '#D9F0F6', 4.5],
  ['Mint text / aqua section', '#23674E', '#D9F0F6', 4.5],
  ['Sunshine text / aqua section', '#795716', '#D9F0F6', 4.5],
  ['AI message text / warm surface', '#16394C', '#F3E5D8', 4.5],
  ['Dark primary text / dark canvas', '#FFFFFF', '#102F42', 4.5],
  ['Dark secondary text / dark canvas', '#D9F0F6', '#102F42', 4.5],
  ['Dark action text / dark action', '#16394C', '#B8E3EF', 4.5],
  ['User message text / light user bubble', '#16394C', '#B8E3EF', 4.5],
];

const channel = (value) => {
  const normalized = value / 255;
  return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex) => {
  const normalized = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((offset) => channel(parseInt(normalized.slice(offset, offset + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (foreground, background) => {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

let failed = false;
for (const [name, foreground, background, minimum] of pairs) {
  const ratio = contrast(foreground, background);
  const pass = ratio >= minimum;
  failed ||= !pass;
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}: ${ratio.toFixed(2)}:1 (minimum ${minimum}:1)`);
}

if (failed) process.exitCode = 1;
