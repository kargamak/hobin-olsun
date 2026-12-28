import fs from 'fs';
import path from 'path';
import { HOBBIES } from '../src/data/hobbies.js';
import { APP_META, getBudgetTier } from '../src/config/appConfig.js';

const HOBBIES_PATH = path.resolve('src/data/hobbies.js');
const DEFAULT_CSV = path.resolve('data/hobby-prices.csv');
const HOBBIES_HEADER = [
  '// Hobin Olsun — Merkezi, doğrulanmış ve zenginleştirilmiş hobi veritabanı (440 hobi)',
  '// Her hobide tutarlı bütçe, motivasyon vektörü, görsel metaverisi, ilk deneme rehberi, 7 günlük program ve kaynaklar bulunur.',
  '',
  'export const HOBBIES = ',
].join('\n');

const CSV_COLUMNS = [
  'hobby_id',
  'hobby_name',
  'category',
  'monthly_recurring_min',
  'item',
  'is_mandatory',
  'approx_cost',
  'note',
];

function parseArgs(argv) {
  const [command, ...rest] = argv;
  const flags = {};
  for (const token of rest) {
    if (!token.startsWith('--')) continue;
    const eq = token.indexOf('=');
    if (eq === -1) flags[token.slice(2)] = true;
    else flags[token.slice(2, eq)] = token.slice(eq + 1);
  }
  return { command, flags };
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseCsv(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (inQuotes) {
    throw new Error('CSV biçim hatası: kapanmamış tırnak.');
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

function roundTo(amount, step) {
  if (amount <= 0) return 0;
  if (!step || step <= 0) return Math.round(amount);
  return Math.max(step, Math.round(amount / step) * step);
}

function validateNonNegativeNumber(raw, context) {
  const num = Number(raw);
  if (typeof raw === 'boolean' || !String(raw ?? '').trim() || !Number.isFinite(num) || num < 0) {
    throw new Error(`Geçersiz tutar (${context}): ${raw}`);
  }
  return num;
}

function writeHobbies(hobbies) {
  const payload = `${HOBBIES_HEADER}${JSON.stringify(hobbies, null, 2)};\n`;
  fs.writeFileSync(HOBBIES_PATH, payload, 'utf8');
}

function syncHobbies(hobbies, dateOverride) {
  if (dateOverride !== undefined && !/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(dateOverride)) {
    throw new Error(`Geçersiz tarih (--date=YYYY-MM bekleniyor): ${dateOverride}`);
  }
  let changed = 0;
  for (const h of hobbies) {
    if (!h.budget) h.budget = { currency: 'TRY', is_estimated: true };
    const verifiedAt = dateOverride ?? h.budget.price_verified_at ?? APP_META.priceVerifiedAt;
    const mandSum = (h.starter_kit || [])
      .filter((k) => k.is_mandatory)
      .reduce((sum, k) => sum + (Number(k.approx_cost) || 0), 0);
    const tier = getBudgetTier(mandSum);
    if (
      h.budget.initial_setup_min !== mandSum
      || h.budget.tier !== tier
      || h.budget.price_verified_at !== verifiedAt
    ) {
      changed++;
    }
    h.budget.initial_setup_min = mandSum;
    h.budget.tier = tier;
    h.budget.price_verified_at = verifiedAt;
    if (!h.budget.currency) h.budget.currency = 'TRY';
    if (typeof h.budget.is_estimated !== 'boolean') h.budget.is_estimated = true;
  }
  return changed;
}

function cloneHobbies() {
  return structuredClone(HOBBIES);
}

function median(sorted) {
  if (!sorted.length) return 0;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * p));
  return sorted[idx];
}

function cmdExport(flags) {
  const outPath = path.resolve(flags.out || DEFAULT_CSV);
  const lines = [CSV_COLUMNS.join(',')];
  let rowCount = 0;
  for (const h of HOBBIES) {
    const monthly = Number(h.budget?.monthly_recurring_min) || 0;
    for (const k of h.starter_kit || []) {
      const cells = [
        h.id,
        h.name,
        h.category,
        monthly,
        k.item ?? '',
        Boolean(k.is_mandatory),
        Number(k.approx_cost) || 0,
        k.note ?? '',
      ];
      lines.push(cells.map(escapeCsvCell).join(','));
      rowCount++;
    }
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `\uFEFF${lines.join('\r\n')}\r\n`, 'utf8');
  console.log(`CSV dışa aktarıldı: ${outPath} (${HOBBIES.length} hobi, ${rowCount} ekipman satırı)`);
}

function cmdImport(flags) {
  const inPath = path.resolve(flags.in || DEFAULT_CSV);
  if (!fs.existsSync(inPath)) {
    throw new Error(`CSV dosyası bulunamadı: ${inPath}`);
  }
  const rows = parseCsv(fs.readFileSync(inPath, 'utf8'));
  if (rows.length < 2) {
    throw new Error('CSV dosyası boş veya yalnızca başlık içeriyor.');
  }
  const header = rows[0].map((c) => c.trim());
  const expected = CSV_COLUMNS;
  if (header.length !== expected.length || expected.some((col, i) => header[i] !== col)) {
    throw new Error(`CSV sütunları beklenen şemayla uyuşmuyor.\nBeklenen: ${expected.join(',')}\nBulunan : ${header.join(',')}`);
  }

  const hobbies = cloneHobbies();
  const byId = new Map(hobbies.map((h) => [h.id, h]));
  const grouped = new Map();

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const lineNo = i + 1;
    if (r.length !== expected.length) {
      throw new Error(`Satır ${lineNo}: ${expected.length} sütun bekleniyor, ${r.length} bulundu.`);
    }
    const [hobbyId, , , monthlyRaw, item, mandatoryRaw, costRaw, note] = r;
    if (!byId.has(hobbyId)) {
      throw new Error(`Satır ${lineNo}: bilinmeyen hobby_id "${hobbyId}".`);
    }
    const monthly = validateNonNegativeNumber(monthlyRaw, `satır ${lineNo} monthly_recurring_min`);
    const cost = validateNonNegativeNumber(costRaw, `satır ${lineNo} approx_cost`);
    const mandToken = String(mandatoryRaw).trim().toLowerCase();
    if (mandToken !== 'true' && mandToken !== 'false') {
      throw new Error(`Satır ${lineNo}: is_mandatory "true" veya "false" olmalı (bulunan: "${mandatoryRaw}").`);
    }
    if (!item || !item.trim()) {
      throw new Error(`Satır ${lineNo}: boş ekipman adı.`);
    }

    let bucket = grouped.get(hobbyId);
    if (!bucket) {
      bucket = { monthly, items: [] };
      grouped.set(hobbyId, bucket);
    } else if (bucket.monthly !== monthly) {
      throw new Error(`Satır ${lineNo}: "${hobbyId}" için tutarsız monthly_recurring_min (${bucket.monthly} vs ${monthly}).`);
    }
    bucket.items.push({
      item,
      is_mandatory: mandToken === 'true',
      approx_cost: cost,
      note,
    });
  }

  for (const [hobbyId, bucket] of grouped.entries()) {
    const h = byId.get(hobbyId);
    // Tek bir hobinin tüm satırları gerekli. Eksik veya yinelenen satırlar fiyatı değiştirmesin.
    const expectedItems = new Set(h.starter_kit.map(k => k.item));
    if (bucket.items.length !== h.starter_kit.length || bucket.items.some(k => !expectedItems.delete(k.item))) {
      throw new Error(`${hobbyId} için eksik, yinelenen veya tanınmayan ekipman. Güncel CSV'nin tüm ekipman satırlarını kullan.`);
    }
    h.budget.monthly_recurring_min = bucket.monthly;
    h.starter_kit = bucket.items;
  }

  const changed = syncHobbies([...grouped.keys()].map(id => byId.get(id)), flags.date);
  writeHobbies(hobbies);
  console.log(`CSV içe aktarıldı: ${grouped.size} hobi işlendi, ${changed} bütçe kaydı senkronlandı.`);
}

function cmdSync(flags) {
  const hobbies = cloneHobbies();
  const changed = syncHobbies(hobbies, flags.date);
  writeHobbies(hobbies);
  console.log(`Senkron tamamlandı: ${hobbies.length} hobi kontrol edildi, ${changed} kayıt güncellendi.`);
}

function cmdScale(flags) {
  const factor = Number(flags.factor);
  if (!Number.isFinite(factor) || factor <= 0) {
    throw new Error('Geçerli bir pozitif --factor=<sayı> gir (örn. --factor=1.15).');
  }
  const roundStep = flags.round == null ? 50 : Number(flags.round);
  if (!Number.isFinite(roundStep) || roundStep < 0) {
    throw new Error('Geçerli bir --round=<sayı> gir (örn. --round=50 veya --round=0).');
  }
  const category = flags.category ? String(flags.category) : null;
  const hobbies = cloneHobbies();
  if (category && !hobbies.some(h => h.category === category)) {
    throw new Error(`Bilinmeyen kategori: ${category}`);
  }
  const touched = [];

  for (const h of hobbies) {
    if (category && h.category !== category) continue;
    let modified = false;
    for (const k of h.starter_kit || []) {
      const prev = Number(k.approx_cost) || 0;
      if (prev > 0) {
        const next = roundTo(prev * factor, roundStep);
        if (next !== prev) modified = true;
        k.approx_cost = next;
      }
    }
    const prevMonthly = Number(h.budget?.monthly_recurring_min) || 0;
    if (prevMonthly > 0) {
      const nextMonthly = roundTo(prevMonthly * factor, roundStep);
      if (nextMonthly !== prevMonthly) modified = true;
      h.budget.monthly_recurring_min = nextMonthly;
    }
    if (modified) touched.push(h);
  }

  const changed = syncHobbies(touched, flags.date);
  if (touched.length) writeHobbies(hobbies);
  console.log(`Ölçekleme tamamlandı (factor=${factor}, round=${roundStep}${category ? `, category=${category}` : ''}): ${touched.length} hobi güncellendi, ${changed} bütçe kaydı senkronlandı.`);
}

function cmdApply(flags) {
  if (!flags.patch) {
    throw new Error('--patch=<dosya.json> parametresi gerekli.');
  }
  const patchPath = path.resolve(flags.patch);
  if (!fs.existsSync(patchPath)) {
    throw new Error(`Yama dosyası bulunamadı: ${patchPath}`);
  }
  const patch = JSON.parse(fs.readFileSync(patchPath, 'utf8'));
  const hobbies = cloneHobbies();
  const byId = new Map(hobbies.map((h) => [h.id, h]));
  let applied = 0;

  for (const [hobbyId, delta] of Object.entries(patch)) {
    const h = byId.get(hobbyId);
    if (!h) {
      throw new Error(`Yama hatası: bilinmeyen hobby_id "${hobbyId}".`);
    }
    if (delta.monthly_recurring_min !== undefined) {
      h.budget.monthly_recurring_min = validateNonNegativeNumber(delta.monthly_recurring_min, `${hobbyId}.monthly_recurring_min`);
    }
    if (delta.starter_kit !== undefined) {
      if (!Array.isArray(delta.starter_kit) || delta.starter_kit.length === 0) {
        throw new Error(`Yama hatası: ${hobbyId}.starter_kit boş olmayan bir dizi olmalı.`);
      }
      h.starter_kit = delta.starter_kit.map((k, idx) => {
        if (!k.item || !String(k.item).trim()) {
          throw new Error(`Yama hatası: ${hobbyId}.starter_kit[${idx}].item boş olamaz.`);
        }
        if (typeof k.is_mandatory !== 'boolean') {
          throw new Error(`Yama hatası: ${hobbyId}.starter_kit[${idx}].is_mandatory boolean olmalı.`);
        }
        return {
          item: String(k.item),
          is_mandatory: k.is_mandatory,
          approx_cost: validateNonNegativeNumber(k.approx_cost, `${hobbyId}.starter_kit[${idx}].approx_cost`),
          note: String(k.note ?? ''),
        };
      });
    }
    applied++;
  }

  const changed = syncHobbies(Object.keys(patch).map(id => byId.get(id)), flags.date);
  writeHobbies(hobbies);
  console.log(`Yama uygulandı: ${applied} hobi güncellendi, ${changed} bütçe kaydı senkronlandı.`);
}

const ZERO_COST_RE = /\b(telefon|akıllı telefon|bilgisayar|laptop|dizüstü|masaüstü|internet|ücretsiz|mevcut|evdeki|su\b|fırın|tencere|tava|ocak|bıçak|kaşık|bardak|kâse|kase|masa\b|sandalye|makas\b|kalem ve kağıt|kağıt ve kalem|not defteri|pdf|web sitesi|açık kaynak|tarayıcı)/i;
const DRAWING_TABLET_RE = /çizim tableti|grafik tablet|wacom|xp-pen|kalem tablet/i;

function cmdAudit() {
  const tiers = { free: 0, low: 0, medium: 0, high: 0 };
  const byCat = {};
  let nonMult50 = 0;
  let mismatches = 0;
  const suspiciousZeroCandidates = [];
  const venueZeroMonthly = [];
  const topSetup = [];

  for (const h of HOBBIES) {
    const setup = Number(h.budget?.initial_setup_min) || 0;
    const monthly = Number(h.budget?.monthly_recurring_min) || 0;
    const mandSum = (h.starter_kit || []).filter((k) => k.is_mandatory).reduce((s, k) => s + (Number(k.approx_cost) || 0), 0);
    if (mandSum !== setup || h.budget?.tier !== getBudgetTier(setup)) mismatches++;

    tiers[h.budget?.tier] = (tiers[h.budget?.tier] || 0) + 1;
    const c = (byCat[h.category] ??= { n: 0, setups: [], monthlies: [], monthlyZero: 0 });
    c.n++;
    c.setups.push(setup);
    c.monthlies.push(monthly);
    if (monthly === 0) c.monthlyZero++;

    if (monthly % 50 !== 0) nonMult50++;
    for (const k of h.starter_kit || []) {
      const cost = Number(k.approx_cost) || 0;
      if (cost % 50 !== 0) nonMult50++;
      if (cost > 0 && ZERO_COST_RE.test(k.item) && !DRAWING_TABLET_RE.test(k.item)) {
        suspiciousZeroCandidates.push({ id: h.id, item: k.item, cost, mand: k.is_mandatory });
      }
    }

    if (h.environment?.location === 'specialized_venue' && monthly === 0) {
      venueZeroMonthly.push({ id: h.id, name: h.name, setup });
    }
    topSetup.push({ id: h.id, name: h.name, cat: h.category, setup, monthly });
  }

  console.log('=== PRICE AUDIT REPORT ===');
  console.log(`Total hobbies        : ${HOBBIES.length}`);
  console.log(`Budget/tier mismatch : ${mismatches}`);
  console.log(`Non-50 TL entries    : ${nonMult50}`);
  console.log('Tier distribution    :', tiers);
  console.log('\n--- By Category ---');
  for (const [cat, c] of Object.entries(byCat)) {
    c.setups.sort((a, b) => a - b);
    c.monthlies.sort((a, b) => a - b);
    console.log(
      `${cat.padEnd(20)} n=${String(c.n).padStart(3)} | `
      + `setup med=${String(median(c.setups)).padStart(4)} p90=${String(percentile(c.setups, 0.9)).padStart(5)} max=${String(c.setups.at(-1)).padStart(5)} | `
      + `monthly zero=${String(c.monthlyZero).padStart(2)} med=${String(median(c.monthlies)).padStart(4)} p90=${String(percentile(c.monthlies, 0.9)).padStart(4)} max=${String(c.monthlies.at(-1)).padStart(4)}`,
    );
  }

  topSetup.sort((a, b) => b.setup - a.setup);
  console.log('\n--- Top 15 Highest Initial Setup ---');
  for (const x of topSetup.slice(0, 15)) {
    console.log(`  ${String(x.setup).padStart(5)} TL (aylık ${String(x.monthly).padStart(4)}) [${x.id}] ${x.name}`);
  }

  console.log(`\n--- Specialized Venue w/ 0 Monthly (${venueZeroMonthly.length}) ---`);
  for (const x of venueZeroMonthly.slice(0, 20)) {
    console.log(`  setup=${String(x.setup).padStart(5)} TL [${x.id}] ${x.name}`);
  }

  console.log(`\n--- Suspicious >0 TL Basic/Device Items (${suspiciousZeroCandidates.length}) ---`);
  for (const x of suspiciousZeroCandidates.slice(0, 25)) {
    console.log(`  ${String(x.cost).padStart(5)} TL mand=${x.mand} [${x.id}] ${x.item}`);
  }
}

const { command, flags } = parseArgs(process.argv.slice(2));
switch (command) {
  case 'export': cmdExport(flags); break;
  case 'import': cmdImport(flags); break;
  case 'sync': cmdSync(flags); break;
  case 'scale': cmdScale(flags); break;
  case 'apply': cmdApply(flags); break;
  case 'audit': cmdAudit(); break;
  default:
    console.error('Kullanım: node scripts/prices.mjs <export|import|sync|scale|apply|audit> [bayraklar]');
    process.exit(1);
}
