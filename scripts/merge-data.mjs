import fs from 'fs';
import path from 'path';
import { HOBBIES as BASE_HOBBIES } from '../src/data/hobbies.base.js';
import { getBudgetTier, APP_META } from '../src/config/appConfig.js';

const SCRATCH = 'C:/Users/ufukz/.gemini/antigravity/brain/0db662df-2199-4c7a-997a-e5e33e7cdf2f/scratch';
const MINI_OUT = path.join(SCRATCH, 'mini_out');
const MEDIA_JSON = path.resolve('src/data/hobbyMedia.json');
const GUIDES_DIR = path.resolve('src/data/guides');

fs.mkdirSync(GUIDES_DIR, { recursive: true });

// 1. Load all 21 guide chunks
const allGuides = {};
const files = fs.readdirSync(MINI_OUT).filter(f => /^c\d+\.json$/.test(f)).sort();
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(MINI_OUT, f), 'utf8'));
  Object.assign(allGuides, data);
}
console.log(`Loaded ${Object.keys(allGuides).length} guides from ${files.length} chunks.`);

// 2. Load hobbyMedia.json and write src/data/hobbyMedia.js
const mediaArr = JSON.parse(fs.readFileSync(MEDIA_JSON, 'utf8'));
const mediaById = {};
for (const m of mediaArr) {
  mediaById[m.id] = {
    id: m.id,
    src: m.src,
    alt: m.alt,
    source: m.source,
    sourceUrl: m.sourceUrl || '',
    license: m.license || '',
    verified: Boolean(m.verified),
    verifiedAt: m.verifiedAt || null
  };
}
fs.writeFileSync(
  path.resolve('src/data/hobbyMedia.js'),
  `// Merkezi hobi görsel eşleştirme ve doğrulama kaydı (147 hobi)\nexport const HOBBY_MEDIA = ${JSON.stringify(mediaById, null, 2)};\n`,
  'utf8'
);

// 3. Group guides by category and write modular guide files
const byCat = {};
for (const h of BASE_HOBBIES) {
  const g = allGuides[h.id];
  if (!g) {
    throw new Error(`MISSING GUIDE for hobby: ${h.id}`);
  }
  (byCat[h.category] ||= {})[h.id] = g;
}

const catImports = [];
const catSpreads = [];
for (const [cat, map] of Object.entries(byCat)) {
  const constName = `${cat.toUpperCase()}_GUIDES`;
  const fname = `${cat}.js`;
  fs.writeFileSync(
    path.join(GUIDES_DIR, fname),
    `// ${cat} başlangıç rehberleri, 7 günlük programlar ve kaynaklar (${Object.keys(map).length} hobi)\nexport const ${constName} = ${JSON.stringify(map, null, 2)};\n`,
    'utf8'
  );
  catImports.push(`import { ${constName} } from './${fname}';`);
  catSpreads.push(`  ...${constName}`);
}

fs.writeFileSync(
  path.join(GUIDES_DIR, 'index.js'),
  `${catImports.join('\n')}\n\nexport const HOBBY_GUIDES = {\n${catSpreads.join(',\n')}\n};\n`,
  'utf8'
);

// 4. Reconcile all 147 hobbies and write enriched src/data/hobbies.js
const enriched = BASE_HOBBIES.map(h => {
  const g = allGuides[h.id];
  const m = mediaById[h.id];
  if (!m || !m.src) throw new Error(`MISSING MEDIA for hobby: ${h.id}`);

  // Clean starter kit & reconcile mandatory sum === initial_setup_min
  const kitRaw = g.budget_fix?.starter_kit || h.starter_kit || [];
  const starterKit = kitRaw.map(item => ({
    item: String(item.item || '').trim(),
    is_mandatory: Boolean(item.is_mandatory),
    approx_cost: Math.max(0, Math.round(Number(item.approx_cost) || 0)),
    ...(item.note ? { note: String(item.note).trim() } : {})
  }));
  const mandatorySum = starterKit
    .filter(k => k.is_mandatory)
    .reduce((sum, k) => sum + k.approx_cost, 0);
  const monthly = Math.max(
    0,
    Math.round(
      g.budget_fix?.monthly_recurring_min !== undefined
        ? Number(g.budget_fix.monthly_recurring_min) || 0
        : Number(h.budget.monthly_recurring_min) || 0
    )
  );
  const tier = getBudgetTier(mandatorySum);

  // Clean motivation vector (clamp 0..1)
  const motRaw = g.motivation || {};
  const motKeys = [
    'tangible_making', 'mental_focus', 'creativity', 'physical_movement',
    'discovery_curation', 'digital_making', 'relaxation', 'social_connection'
  ];
  const motivation = {};
  for (const k of motKeys) {
    const v = Number(motRaw[k]);
    motivation[k] = Number.isFinite(v) ? Math.min(1, Math.max(0, Math.round(v * 100) / 100)) : 0;
  }

  const firstTry = g.first_try_guide;
  const firstAction = {
    duration_minutes: Math.max(1, Math.round(Number(firstTry?.duration_minutes) || h.first_action?.duration_minutes || 15)),
    description: firstTry?.task_title
      ? `${firstTry.task_title}. ${(firstTry.steps || [])[0] || ''}`.trim()
      : (h.first_action?.description || '')
  };

  // Derive friction_points from quit_reasons so legacy fields stay synced
  const frictionPoints = Array.isArray(g.quit_reasons) && g.quit_reasons.length > 0
    ? g.quit_reasons.map(q => `${q.reason} — ${q.solution}`)
    : h.friction_points;

  return {
    id: h.id,
    name: h.name,
    slug: h.slug,
    category: h.category,
    categoryNameTr: h.categoryNameTr,
    shortDescription: g.shortDescription || h.shortDescription,
    imageUrl: m.src,
    imageAlt: m.alt,
    imageVerified: m.verified,
    tags: h.tags,
    difficulty: ['Kolay', 'Orta', 'Zor'].includes(g.difficulty) ? g.difficulty : 'Orta',
    requires_screen: Boolean(g.requires_screen),
    motivation,
    budget: {
      tier,
      initial_setup_min: mandatorySum,
      monthly_recurring_min: monthly,
      currency: 'TRY',
      price_verified_at: APP_META.priceVerifiedAt,
      is_estimated: true
    },
    time_commitment: h.time_commitment,
    environment: h.environment,
    starter_kit: starterKit,
    first_action: firstAction,
    friction_points: frictionPoints,
    first_try_guide: firstTry,
    seven_day_plan: g.seven_day_plan,
    learning_resources: g.learning_resources,
    common_mistakes: g.common_mistakes,
    quit_reasons: g.quit_reasons,
    highlightBadges: h.highlightBadges
  };
});

fs.writeFileSync(
  path.resolve('src/data/hobbies.js'),
  `// Hobin Olsun — Merkezi, doğrulanmış ve zenginleştirilmiş hobi veritabanı (147 hobi)\n// Her hobide tutarlı bütçe, motivasyon vektörü, görsel metaverisi, ilk deneme rehberi, 7 günlük program ve kaynaklar bulunur.\n\nexport const HOBBIES = ${JSON.stringify(enriched, null, 2)};\n`,
  'utf8'
);

console.log(`SUCCESS: Merged ${enriched.length} hobbies into src/data/hobbies.js, src/data/hobbyMedia.js, and src/data/guides/*.js`);
