import { defineConfig } from 'vite';
import { detailFields, previewHobby } from './scripts/catalog.mjs';

// The source file remains a regular ES module for validation and pricing tools.
const groupSize = 40;
function catalogModule(hobbies) {
  const loaders = Array.from({ length: Math.ceil(hobbies.length / groupSize) },
    (_, i) => `() => import('./hobbies.js?guide=${i}')`);
  const rows = hobbies.map(previewHobby);
  // Repeated field names account for a large part of the catalog payload.
  const columns = {};
  for (const key of ['motivation', 'environment', 'time_commitment', 'budget', 'schedule']) {
    const names = [...new Set(rows.flatMap(row => Object.keys(row[key])))];
    columns[key] = names;
    for (const row of rows) row[key] = names.map(name => row[key][name]);
  }
  const fields = Object.keys(rows[0]);
  const values = rows.map(row => fields.map(name => row[name]));
  return `
    const loaders = [${loaders.join(',')}];
    const columns = ${JSON.stringify(columns)};
    const fields = ${JSON.stringify(fields)};
    export const HOBBIES = ${JSON.stringify(values)}.map((values, i) => {
      const h = Object.fromEntries(fields.map((name, n) => [name, values[n]]));
      h.groupIndex = Math.floor(i / ${groupSize});
      for (const [key, names] of Object.entries(columns)) {
        h[key] = Object.fromEntries(names.map((name, n) => [name, h[key][n]]));
      }
      return h;
    });
    export async function loadHobby(h) {
      const { default: group } = await loaders[h.groupIndex]();
      if (!group[h.id]) throw new Error('Rehber bulunamadı.');
      return { ...h, ...group[h.id] };
    }
  `;
}

export default defineConfig({
  plugins: [{
    name: 'hobby-catalog',
    enforce: 'pre',
    transform(source, id) {
      const [file, query] = id.split('?');
      if (!file.endsWith('/src/data/hobbies.js') || !query) return;
      const params = new URLSearchParams(query);
      if (!params.has('catalog') && !params.has('guide')) return;
      const start = source.indexOf('[', source.indexOf('export const HOBBIES'));
      const hobbies = JSON.parse(source.slice(start, source.lastIndexOf(']') + 1));
      if (params.has('catalog')) return catalogModule(hobbies);
      const offset = Number(params.get('guide')) * groupSize;
      const group = hobbies.slice(offset, offset + groupSize).map(h => [h.id, detailFields(h)]);
      return `export default ${JSON.stringify(Object.fromEntries(group))};`;
    },
  }],
});
