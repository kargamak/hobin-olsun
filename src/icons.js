const path = (d) => `<path d="${d}"/>`;
const circle = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const rect = (x, y, width, height, rx) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;

const heart = 'M20.8 4.9a5.4 5.4 0 0 0-7.6 0L12 6.1l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.5a5.4 5.4 0 0 0 0-7.6Z';
const sheet = 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6';
const speaker = 'M11 4 6 8H3v8h3l5 4Z';

export const ICONS = Object.freeze({
  sparkles: path('m13 3 2.2 6.8L22 12l-6.8 2.2L13 21l-2.2-6.8L4 12l6.8-2.2ZM4 2v4M2 4h4'),
  compass: circle(12, 12, 9.5) + path('m16.5 7.5-3 6-6 3 3-6Z'),
  bookOpen: path('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14'),
  helpCircle: circle(12, 12, 9.5) + path('M9 9a3 3 0 1 1 5 2.2c-1.2.9-2 1.4-2 3M12 17h.01'),
  arrowRight: path('M4 12h16m-7-7 7 7-7 7'),
  arrowLeft: path('M20 12H4m7-7-7 7 7 7'),
  chevronDown: path('m6 9 6 6 6-6'),
  chevronRight: path('m9 5 7 7-7 7'),
  search: circle(10.5, 10.5, 7) + path('m16 16 5 5'),
  sliders: path('M3 7h4m6 0h8M3 17h10m6 0h2') + circle(10, 7, 3) + circle(16, 17, 3),
  filter: path('M3 4h18l-7 8v7l-4 2v-9Z'),
  x: path('m6 6 12 12M18 6 6 18'),
  check: path('m4 12 5 5L20 6'),
  checkCircle: circle(12, 12, 9.5) + path('m7.5 12 3 3 6-6'),
  alertTriangle: path('m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01'),
  info: circle(12, 12, 9.5) + path('M12 11v6m0-10h.01'),
  clock: circle(12, 12, 9.5) + path('M12 6v6l4 2'),
  wallet: path('M20 8V5a1 1 0 0 0-1-1L5 6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h15V8H5') + path('M21 12h-5v5h5ZM18 14.5h.01'),
  mapPin: path('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z') + circle(12, 10, 2.5),
  heart: path(heart),
  heartFilled: `<path d="${heart}" fill="currentColor"/>`,
  copy: rect(8, 8, 13, 13, 2) + path('M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1'),
  share: circle(18, 5, 3) + circle(5, 12, 3) + circle(18, 19, 3) + path('m8 10.5 7.3-4M8 13.5l7.3 4'),
  rotateCcw: path('M3 5v6h6M3.5 10a9 9 0 1 1 .5 6'),
  trash: path('M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7'),
  zap: path('m13 2-9 12h7l-1 8 10-13h-7Z'),
  scale: path('M12 3v17m-5 1h10M3 7l18-2M5 7l-3 7h6Zm14-1-3 7h6ZM2 14q3 4 6 0m8-1q3 4 6 0'),
  microscope: path('m10 3 3-1 4 9-4 2ZM12 13l1 2 4-2-1-2M4 17h8M6 21h13M16 9a6 6 0 0 1 1 11'),
  palette: path('M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4c-.9-1-.3-2.6 1.2-2.6H18c2 0 3-1.6 3-3.5C21 7 17 3 12 3Z') + circle(7.5, 11, 0.8) + circle(11, 7.5, 0.8) + circle(16, 8.5, 0.8),
  brain: path('M12 5c-1-4-7-3-7 1a4 4 0 0 0-2 6 4 4 0 0 0 2 6c0 4 6 5 7 1Zm0 0c1-4 7-3 7 1a4 4 0 0 1 2 6 4 4 0 0 1-2 6c0 4-6 5-7 1ZM5 6q0 3 3 3m11-3q0 3-3 3M5 18q0-3 3-3m11 3q0-3-3-3'),
  activity: path('M2 12h5l3-8 4 16 3-8h5'),
  monitor: rect(2, 3, 20, 14, 2) + path('M12 17v4m-5 0h10'),
  coffee: path('M3 9h13v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm13 1h2a3 3 0 0 1 0 6h-2M5 3v3m4-3v3m4-3v3'),
  home: path('m2 11 10-8 10 8M5 10v11h5v-7h4v7h5V10'),
  trees: path('m8 3-5 7h3l-4 6h12l-4-6h3ZM8 16v5m8-16 4 6h-2l4 6h-6m2 0v4'),
  building: rect(4, 2, 16, 20, 2) + path('M8 6h1m6 0h1M8 10h1m6 0h1M8 14h1m6 0h1m-6 8v-5h4v5'),
  volumeX: path(speaker) + path('m16 9 6 6m0-6-6 6'),
  volume2: path(speaker) + path('M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14'),
  calendar: rect(3, 5, 18, 16, 2) + path('M7 3v5m10-5v5M3 11h18'),
  externalLink: path('M14 3h7v7m0-7L10 14m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5'),
  play: path('m7 3 14 9-14 9Z'),
  fileText: path(sheet) + path('M8 12h8m-8 4h6'),
  shieldAlert: path('M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3ZM12 8v5m0 4h.01'),
  lightbulb: path('M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM9 20h6m-5 2h4'),
  target: circle(12, 12, 10) + circle(12, 12, 6) + circle(12, 12, 2),
  layers: path('m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5'),
  listChecks: path('m2 6 2 2 4-5m3 4h10M2 16l2 2 4-5m3 4h10'),
  wrench: path('M21 4l-4 4-3-1-1-3 2-2a6 6 0 0 0-7 8L3 16a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-10Z'),
  menu: path('M3 6h18M3 12h18M3 18h18'),
  bookmark: path('M6 3h12v18l-6-4-6 4Z'),
  flame: path('M13 2c1 5-3 6-2 10 2-1 4-3 4-5 4 3 6 6 5 10a8 8 0 0 1-16-2c0-3 2-6 4-8 0 3 1 4 2 4 0-4 2-6 3-9Z'),
  sun: circle(12, 12, 4) + path('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'),
  globe: circle(12, 12, 9.5) + '<ellipse cx="12" cy="12" rx="4.5" ry="9.5"/>' + path('M3 12h18'),
  music: path('M9 17V5l12-3v12M9 9l12-3') + '<ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  chefHat: path('M6 15a5 5 0 1 1 1-10 5.5 5.5 0 0 1 10 0 5 5 0 1 1 1 10v6H6Zm0 3h12'),
  mountain: path('m2 21 8-16 5 9 3-6 5 13ZM7.5 10l2.5 2 2.5-2'),
  award: circle(12, 8, 6) + path('m8 13-2 9 6-3 6 3-2-9'),
  smartphone: rect(6, 2, 12, 20, 2) + path('M10 5h4m-2 14h.01'),
  eyeOff: path('m3 3 18 18M10 5.3c5-1 9 2 12 6.7a22 22 0 0 1-3 3.6M6.2 6.2A21 21 0 0 0 2 12c4 6 9 9 15.2 5.2M10 10a3 3 0 0 0 4 4'),
  trendingDown: path('m2 5 7 7 4-4 9 10m0-7v7h-7'),
  tag: path('M3 3h8l10 10-8 8L3 11Z') + circle(7.5, 7.5, 1),
  package: path('m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5V14'),
  feather: path('M20 3c-3-2-6 0-9 3l-6 7v6h6l7-7c4-4 4-7 2-9ZM3 21 16 8m-8 8h6'),
});

const attributeEntities = Object.freeze({
  '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;',
});

/** Bilinmeyen ikon adlarında boş metin döndürür. Boyut CSS pikselidir. */
export function getIcon(name, className = '', size = 18) {
  if (typeof name !== 'string' || !Object.hasOwn(ICONS, name)) return '';

  const safeClass = typeof className === 'string'
    ? className.replace(/[&"'<>]/g, (character) => attributeEntities[character])
    : '';
  const dimension = Number.isFinite(size) && size > 0 ? size : 18;
  const classAttribute = safeClass ? ` class="${safeClass}"` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg"${classAttribute} width="${dimension}" height="${dimension}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}
