import fs from 'fs';
import path from 'path';
import { scheduleFor } from '../src/schedule.js';
import { HOBBIES } from '../src/data/hobbies.js';
import { HOBBY_MEDIA } from '../src/data/hobbyMedia.js';
import { getBudgetTier } from '../src/config/appConfig.js';

const errors = [];
const warnings = [];
const ids = new Set();
const imgPaths = new Set();

const MOT_KEYS = [
  'tangible_making', 'mental_focus', 'creativity', 'physical_movement',
  'discovery_curation', 'digital_making', 'relaxation', 'social_connection'
];

const SIZ_RE = /\b(yapınız|seçiniz|başlayınız|bütçeniz|vaktiniz|belirttiğiniz|filtreleyebilirsiniz|ayırabilirsiniz|tercihiniz|deneyebilirsiniz|alabilirsiniz|inceleyebilirsiniz|tutunuz|ediniz|olunuz)\b/i;

const descSet = new Set();
const firstTaskSet = new Set();

for (const h of HOBBIES) {
  const tag = `[${h.id}]`;

  // 1. Duplicate ID
  if (ids.has(h.id)) errors.push(`${tag} Duplicate ID`);
  ids.add(h.id);

  // 2. Core fields
  for (const field of ['name', 'slug', 'category', 'categoryNameTr', 'shortDescription', 'imageUrl', 'difficulty']) {
    if (!h[field] || String(h[field]).trim().length < 2) errors.push(`${tag} Missing field: ${field}`);
  }
  if (typeof h.requires_screen !== 'boolean') errors.push(`${tag} requires_screen must be boolean`);

  // 3. Unique & existing image
  if (imgPaths.has(h.imageUrl)) errors.push(`${tag} Duplicate imageUrl: ${h.imageUrl}`);
  imgPaths.add(h.imageUrl);
  const diskImg = path.resolve('public', h.imageUrl.replace(/^\//, ''));
  if (!fs.existsSync(diskImg)) errors.push(`${tag} Image file missing on disk: ${diskImg}`);
  else if (fs.statSync(diskImg).size < 2000) warnings.push(`${tag} Image suspiciously small: ${diskImg}`);
  if (!HOBBY_MEDIA[h.id]) errors.push(`${tag} Missing HOBBY_MEDIA entry`);

  // 4. Budget & mandatory kit reconciliation
  const b = h.budget;
  if (!b || b.initial_setup_min < 0 || b.monthly_recurring_min < 0) errors.push(`${tag} Negative/missing budget`);
  const mandSum = (h.starter_kit || []).filter(k => k.is_mandatory).reduce((s, k) => s + (Number(k.approx_cost) || 0), 0);
  if (mandSum !== b.initial_setup_min) errors.push(`${tag} Budget mismatch: initial_setup_min=${b.initial_setup_min} vs mandatorySum=${mandSum}`);
  if (b.tier !== getBudgetTier(b.initial_setup_min)) errors.push(`${tag} Budget tier mismatch: ${b.tier} vs expected ${getBudgetTier(b.initial_setup_min)}`);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(b.price_verified_at)) errors.push(`${tag} Missing price_verified_at`);
  if ((h.starter_kit || []).length === 0) errors.push(`${tag} Empty starter_kit`);

  // 5. Motivation vector bounds
  if (!h.motivation) errors.push(`${tag} Missing motivation vector`);
  else {
    for (const k of MOT_KEYS) {
      const v = h.motivation[k];
      if (typeof v !== 'number' || Number.isNaN(v) || v < 0 || v > 1) errors.push(`${tag} Invalid motivation.${k}: ${v}`);
    }
    if (h.category === 'digital_creative' && !h.requires_screen) warnings.push(`${tag} digital_creative with requires_screen=false`);
  }

  // 6. First-try guide
  const ft = h.first_try_guide;
  if (!ft) errors.push(`${tag} Missing first_try_guide`);
  else {
    if (!ft.task_title || !ft.steps || ft.steps.length < 3 || ft.steps.length > 8) errors.push(`${tag} Invalid first_try_guide steps (${ft.steps?.length})`);
    if (!ft.success_criterion || !ft.expected_outcome) errors.push(`${tag} Missing success_criterion or expected_outcome`);
    if (!ft.home_alternative) warnings.push(`${tag} Missing home_alternative`);
    if (firstTaskSet.has(ft.task_title.trim().toLowerCase())) warnings.push(`${tag} Duplicate task_title: ${ft.task_title}`);
    firstTaskSet.add(ft.task_title.trim().toLowerCase());
  }

  // 7. 7-day plan & time consistency
  const plan = h.seven_day_plan;
  if (!Array.isArray(plan) || plan.length !== 7) errors.push(`${tag} seven_day_plan must have exactly 7 days (got ${plan?.length})`);
  else {
    const { total, hours } = scheduleFor(h);
    if (!Number.isFinite(h.time_commitment?.min_hours_weekly) || h.time_commitment.min_hours_weekly <= 0) {
      errors.push(`${tag} Invalid minimum weekly hours`);
    }
    if (total <= 0 || !Number.isFinite(hours) || Math.round(hours * 60) < total) errors.push(`${tag} Weekly hours below plan`);
    for (const d of plan) {
      if (!Number.isInteger(d.duration_minutes) || d.duration_minutes < 0) errors.push(`${tag} Invalid duration day ${d.day}`);
      if (!d.title || !d.goal || !d.activity) errors.push(`${tag} Incomplete day ${d.day} in seven_day_plan`);
    }
  }

  // 8. Learning resources & fake video check
  const res = h.learning_resources;
  if (!Array.isArray(res) || res.length < 2) errors.push(`${tag} Too few learning_resources`);
  else {
    for (const r of res) {
      if (!r.url || !/^https?:\/\//.test(r.url)) errors.push(`${tag} Invalid URL: ${r.url}`);
      if (/youtube\.com\/watch\?v=/i.test(r.url) || /youtu\.be\//i.test(r.url)) {
        errors.push(`${tag} Forbidden direct YouTube video URL (use search URL): ${r.url}`);
      }
      if (!r.title) errors.push(`${tag} Resource missing title`);
      if (!['TR', 'EN'].includes(r.language)) warnings.push(`${tag} Resource missing TR/EN language tag: ${r.language}`);
    }
  }

  // 9. Common mistakes & quit reasons
  if (!Array.isArray(h.common_mistakes) || h.common_mistakes.length < 3) errors.push(`${tag} Need >=3 common_mistakes`);
  if (!Array.isArray(h.quit_reasons) || h.quit_reasons.length < 3) errors.push(`${tag} Need >=3 quit_reasons`);
  else {
    for (const q of h.quit_reasons) {
      if (!q.reason || !q.solution) errors.push(`${tag} Incomplete quit_reason entry`);
    }
  }

  // 10. Uniqueness & "sen" tone check
  if (descSet.has(h.shortDescription.trim())) warnings.push(`${tag} Duplicate shortDescription`);
  descSet.add(h.shortDescription.trim());
  const textBlob = [h.shortDescription, ft?.task_title, ...(ft?.steps || [])].join(' ');
  if (SIZ_RE.test(textBlob)) warnings.push(`${tag} Formal "siz" phrasing detected: ${textBlob.match(SIZ_RE)[0]}`);
}

const verifiedImages = Object.values(HOBBY_MEDIA).filter(m => m.verified).length;
const verifiedResources = HOBBIES.filter(h => (h.learning_resources || []).some(r => r.verified)).length;

console.log('=== DATA VALIDATION SUMMARY ===');
console.log(`Total hobbies      : ${HOBBIES.length}`);
console.log(`Unique IDs         : ${ids.size}`);
console.log(`Unique local images: ${imgPaths.size}`);
console.log(`Verified images    : ${verifiedImages}`);
console.log(`Hobbies w/ guide   : ${HOBBIES.filter(h => h.first_try_guide?.steps?.length >= 3).length}`);
console.log(`Hobbies w/ 7-day   : ${HOBBIES.filter(h => h.seven_day_plan?.length === 7).length}`);
console.log(`Hobbies w/ valid res: ${verifiedResources}`);
console.log(`ERRORS             : ${errors.length}`);
console.log(`WARNINGS           : ${warnings.length}`);
if (errors.length) {
  console.log('\n--- ERRORS (first 40) ---');
  for (const e of errors.slice(0, 40)) console.log('  ERROR:', e);
}
if (warnings.length) {
  console.log('\n--- WARNINGS (first 40) ---');
  for (const w of warnings.slice(0, 40)) console.log('  WARN:', w);
}
process.exit(errors.length > 0 ? 1 : 0);
