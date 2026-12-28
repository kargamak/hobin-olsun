import { readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { HOBBIES } from '../src/data/hobbies.js';
import { HOBBY_GUIDES } from '../src/data/guides/index.js';
import { HOBBY_MEDIA } from '../src/data/hobbyMedia.js';

const file = name => new URL('../src/data/' + name, import.meta.url);
const media = JSON.parse(readFileSync(file('hobbyMedia.json'), 'utf8'));
const images = Object.fromEntries(media.map(({ id, src, alt, source, sourceUrl, license, verified, verifiedAt }) =>
  [id, { id, src, alt, source, sourceUrl, license, verified, verifiedAt }]));
if (media.length !== HOBBIES.length || Object.keys(images).length !== media.length
    || Object.keys(HOBBY_GUIDES).length !== HOBBIES.length) {
  throw new Error('Hobi, rehber ve görsel kayıtlarının sayısı uyuşmuyor.');
}

// Prices, equipment and the legacy summary fields belong to the current catalog.
// In particular, never restore an old guide's budget_fix over a newer price import.
const merged = HOBBIES.map(h => {
  const guide = HOBBY_GUIDES[h.id];
  const image = images[h.id];
  if (!guide?.first_try_guide?.steps?.length || guide.seven_day_plan?.length !== 7 || !image?.src) {
    throw new Error(`Eksik rehber veya görsel: ${h.id}`);
  }
  const { shortDescription, difficulty, requires_screen, motivation, first_try_guide,
    seven_day_plan, learning_resources, common_mistakes, quit_reasons } = guide;
  return { ...h, shortDescription, difficulty, requires_screen, motivation, first_try_guide,
    seven_day_plan, learning_resources, common_mistakes, quit_reasons,
    imageUrl: image.src, imageAlt: image.alt, imageVerified: image.verified };
});

const updates = [
  ['hobbies.js', 'HOBBIES', HOBBIES, merged],
  ['hobbyMedia.js', 'HOBBY_MEDIA', HOBBY_MEDIA, images],
].filter(([, , previous, next]) => !isDeepStrictEqual(previous, next));
if (process.argv.includes('--check')) {
  if (updates.length) throw new Error('Katalog güncel değil. npm run data:merge çalıştır.');
} else {
  for (const [name, symbol, , next] of updates) {
    const marker = `export const ${symbol} = `;
    const original = readFileSync(file(name), 'utf8');
    const index = original.indexOf(marker);
    if (index < 0) throw new Error(`Beklenmeyen dosya biçimi: ${name}`);
    writeFileSync(file(name), original.slice(0, index) + marker + JSON.stringify(next, null, 2) + ';\n');
  }
}
console.log(`${merged.length} hobi ve rehber kontrol edildi. Değişen dosya sayısı ${updates.length}.`);
