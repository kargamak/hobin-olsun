import './test-scoring-rules.mjs';
import { scheduleFor } from '../src/schedule.js';
import { HOBBIES } from '../src/data/hobbies.js';
import { evaluateHobbyRecommendations, calculateHobbyScores } from '../src/scoringEngine.js';
import { getBudgetTier, BUDGET_TIERS, MONTHLY_BUDGET_TIERS } from '../src/config/appConfig.js';

const LOW_MAX = BUDGET_TIERS.low.max;
const MED_MAX = BUDGET_TIERS.medium.max;
const MONTHLY_LOW_MAX = MONTHLY_BUDGET_TIERS.low.max;
const MONTHLY_MED_MAX = MONTHLY_BUDGET_TIERS.medium.max;

const PROFILES = [
  { id: 'P01_bug_repro', label: 'Sorun vakası: El sanatı, 0 TL, 2sa, ekransız, masa, dingin, temiz, sessiz', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'tangible_making' },
  { id: 'P02_zero_student', label: 'Sıfır bütçeli üniversite öğrencisi (zihinsel odak)', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'flexible', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectCoreMot: 'mental_focus' },
  { id: 'P03_detox_dev', label: 'Ekrandan uzaklaşmak isteyen yazılımcı (doğa/hareket)', mode: 'balanced', prefs: { interest: 'physical_movement', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'moderate', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'low', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'any' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectCoreMot: 'physical_movement' },
  { id: 'P04_dorm_student', label: 'Küçük yurtta yaşayan öğrenci (sessiz, temiz, düşük bütçe)', mode: 'balanced', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectCoreMot: 'tangible_making' },
  { id: 'P05_outdoor_explorer', label: 'Açık hava ve keşif tutkunu', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'moderate', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectCoreMot: 'discovery_curation' },
  { id: 'P06_craft_lover_med', label: 'El sanatları tutkunu (orta bütçe, ev odası)', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: MED_MAX, expectCoreMot: 'tangible_making' },
  { id: 'P07_digital_creator', label: 'Dijital üretim yapmak isteyen kullanıcı (0 TL)', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectCoreMot: 'digital_making' },
  { id: 'P08_digital_maker_med', label: 'Dijital & donanım üreticisi (orta bütçe)', mode: 'detailed', prefs: { interest: 'digital_creative', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'moderate', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'low', storageFootprint: 'box', mentalState: 'challenge', socialStyle: 'solo', portability: 'fixed', outputType: 'digital_skill', structureStyle: 'precise', sensoryPreference: 'intellectual', pacingStyle: 'dynamic_variety', priority: 'interest' }, expectMaxBudget: MED_MAX, expectCoreMot: 'digital_making' },
  { id: 'P09_social_active', label: 'Sosyalleşmek isteyen hareketli kullanıcı', mode: 'balanced', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'moderate', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'immediate', monthlyBudget: 'medium', storageFootprint: 'box', mentalState: 'challenge', socialStyle: 'social' }, expectNoScreen: true, expectMaxBudget: MED_MAX, expectCoreMot: 'physical_movement' },
  { id: 'P10_rich_busy', label: 'Yüksek bütçeli, zamanı kısıtlı kullanıcı', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'flexible', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectCoreMot: 'discovery_curation' },
  { id: 'P11_noise_sensitive', label: 'Gürültü hassasiyeti yüksek kullanıcı (kırmızı çizgi)', mode: 'detailed', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'low', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'solo', portability: 'portable', outputType: 'physical_object', structureStyle: 'forgiving', sensoryPreference: 'tactile', pacingStyle: 'repetitive_flow', priority: 'calm' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectSilent: true, expectCoreMot: 'tangible_making' },
  { id: 'P12_undecided', label: 'Hiçbir tercihi olmayan kararsız kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' } },
  { id: 'P13_undecided_bal', label: 'Kararsız kullanıcı (dengeli test, çoğu fark etmez)', mode: 'balanced', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any', sessionLength: 'any', firstWinSpeed: 'patient', monthlyBudget: 'any', storageFootprint: 'dedicated', mentalState: 'zen', socialStyle: 'any' } },
  { id: 'P14_undecided_det', label: 'Kararsız kullanıcı (detaylı test, her şey açık)', mode: 'detailed', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any', sessionLength: 'any', firstWinSpeed: 'patient', monthlyBudget: 'any', storageFootprint: 'dedicated', mentalState: 'zen', socialStyle: 'any', portability: 'any', outputType: 'any', structureStyle: 'any', sensoryPreference: 'any', pacingStyle: 'any', priority: 'interest' } },
  { id: 'P15_zero_outdoor_move', label: '0 TL açık hava sporcu', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'heavy', noiseTolerance: 'any' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'physical_movement' },
  { id: 'P16_coffee_tea', label: 'Evde tat/koku keşfi (orta bütçe)', mode: 'detailed', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'medium', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'solo', portability: 'fixed', outputType: 'experience_curation', structureStyle: 'forgiving', sensoryPreference: 'gustatory', pacingStyle: 'repetitive_flow', priority: 'interest' }, expectNoScreen: true, expectMaxBudget: MED_MAX },
  { id: 'P17_zero_creative_desk', label: '0 TL masa başı dijital tasarım', mode: 'balanced', prefs: { interest: 'digital_creative', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'deep', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectZeroBudget: true, expectCoreMot: 'digital_making' },
  { id: 'P18_mind_puzzle', label: 'Bulmaca ve strateji tutkunu (0 TL)', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'mental_focus' },
  { id: 'P19_impossible_combo', label: 'İmkansız/çok dar kombinasyon (0 TL + özel salon + ekranlı)', mode: 'detailed', prefs: { interest: 'physical_movement', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'challenge', socialStyle: 'social', portability: 'portable', outputType: 'physical_object', structureStyle: 'precise', sensoryPreference: 'gustatory', pacingStyle: 'dynamic_variety', priority: 'budget' }, expectZeroBudget: true, expectNoScreen: true },
  { id: 'P20_audio_creator', label: 'Evde ses/müzik üreticisi', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'any' }, expectMaxBudget: MED_MAX, expectCoreMot: 'digital_making' },
  { id: 'P21_wood_leather', label: 'Gürültülü/tozlu zanaat kabul eden üretici', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'light', messTolerance: 'heavy', noiseTolerance: 'moderate' }, expectNoScreen: true, expectMaxBudget: MED_MAX, expectCoreMot: 'tangible_making' },
  { id: 'P22_senior_calm', label: 'Sakin, hafif, düşük maliyetli hobi arayan', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectCoreMot: 'mental_focus' },
  { id: 'P23_travel_portable', label: 'Seyahat eden taşınabilir hobi arayan', mode: 'detailed', prefs: { interest: 'collecting_curation', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'clean', noiseTolerance: 'any', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'zen', socialStyle: 'solo', portability: 'portable', outputType: 'experience_curation', structureStyle: 'forgiving', sensoryPreference: 'visual', pacingStyle: 'dynamic_variety', priority: 'portability' }, expectNoScreen: true, expectMaxBudget: LOW_MAX },
  { id: 'P24_kitchen_baker', label: 'Mutfak & fermantasyon sever', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'light', messTolerance: 'moderate', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: LOW_MAX },
  { id: 'P25_martial_venue', label: 'Özel salonda disiplinli spor', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'clean', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: MED_MAX, expectCoreMot: 'physical_movement' },
  { id: 'P26_free_desk_creative', label: 'Ücretsiz el sanatları, hafta sonu 4 saat', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'tangible_making' },
  { id: 'P27_low_monthly_zero', label: 'Başlangıç düşük, aylık gider sıfır', mode: 'balanced', prefs: { interest: 'mental_focus', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'challenge', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectZeroMonthly: true },
  { id: 'P28_photo_collector', label: 'Görsel odaklı sokak/analog keşifçi', mode: 'balanced', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'clean', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'low', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: MED_MAX },
  { id: 'P29_beginner_fast_win', label: 'Sabırsız yeni başlayan (hemen ilk günde sonuç)', mode: 'balanced', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: LOW_MAX, expectZeroMonthly: true },
  { id: 'P30_water_sports', label: 'Su / açık hava aktif hafta sonu', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: MED_MAX },
  { id: 'P31_vintage_collector', label: 'Tarihi/koleksiyon meraklısı', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: MED_MAX },
  { id: 'P32_mind_zen_night', label: 'Gece yatmadan önce dingin zihin', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true },
  { id: 'P33_deep_tech_hours', label: 'Haftada 7 saat teknik proje üreticisi', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'low', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectMaxBudget: LOW_MAX },
  { id: 'P34_flex_everything_no_screen', label: 'Sadece sıfır ekran kısıtı olan kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'no_screen', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true },
  { id: 'P35_zero_budget_only', label: 'Sadece 0 TL kısıtı olan kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' }, expectZeroBudget: true },
];

let failed = 0;
let passed = 0;
const summaryRows = [];
const totals = { primary: 0, alternatives: 0, exceptional: 0, noPrimary: 0, empty: 0, maxTie: 0 };

function check(cond, msg) {
  if (!cond) { failed++; console.log('  FAIL:', msg); return false; }
  passed++; return true;
}

// Budget boundary unit tests
for (const [amt, expected] of [
  [0, 'free'],
  [1, 'low'],
  [LOW_MAX, 'low'],
  [LOW_MAX + 1, 'medium'],
  [MED_MAX, 'medium'],
  [MED_MAX + 1, 'high'],
]) {
  check(getBudgetTier(amt) === expected, `Boundary getBudgetTier(${amt}) expected ${expected}, got ${getBudgetTier(amt)}`);
}

// Run all 35 synthetic profiles
for (const p of PROFILES) {
  const res = evaluateHobbyRecommendations(HOBBIES, p.prefs, p.mode, { threshold: 75 });
  const r2 = evaluateHobbyRecommendations(HOBBIES, p.prefs, p.mode, { threshold: 75 });

  // Determinism
  check(
    res.primaryMatches.map(x => x.id).join(',') === r2.primaryMatches.map(x => x.id).join(','),
    `${p.id}: Non-deterministic output`
  );

  // Hard constraint checks on PRIMARY matches
  for (const h of res.primaryMatches) {
    check(h.hardViolations.length === 0, `${p.id}: primary ${h.id} has hardViolations: ${h.hardViolations}`);
    check(!h.isCoreMotivationMismatch, `${p.id}: primary ${h.id} has coreMotivationMismatch`);
    if (p.expectZeroBudget) check(h.budget.initial_setup_min === 0, `${p.id}: primary ${h.id} violates zero budget (${h.budget.initial_setup_min})`);
    if (p.expectMaxBudget !== undefined) {
      const multiplier = [p.prefs.priority].flat().includes('budget') ? 100 : 110;
      check(h.budget.initial_setup_min * 100 <= p.expectMaxBudget * multiplier,
        `${p.id}: primary ${h.id} exceeds budget tolerance`);
    }
    const hours = p.prefs.weeklyHours;
    if (hours < 6) check(scheduleFor(h).hours <= hours * 1.25, `${p.id}: excessive hours ${h.id}`);
    const monthly = {
      none: 0,
      low: MONTHLY_LOW_MAX,
      medium: MONTHLY_MED_MAX,
      up_to_200: 200,
      up_to_500: 500,
    }[p.prefs.monthlyBudget];
    if (monthly != null) check(h.budget.monthly_recurring_min * 100 <= monthly * 110, `${p.id}: excessive monthly cost ${h.id}`);
    if (p.expectNoScreen) check(!h.requires_screen, `${p.id}: primary ${h.id} violates no_screen`);
    if (p.expectZeroMonthly) check((h.budget.monthly_recurring_min || 0) === 0, `${p.id}: primary ${h.id} violates monthly=0 (${h.budget.monthly_recurring_min})`);
    if (p.expectSilent) check(h.environment.noise_level === 'silent', `${p.id}: primary ${h.id} violates silent (${h.environment.noise_level})`);
    if (p.expectCoreMot) check((h.motivation[p.expectCoreMot] ?? 0) >= 0.45, `${p.id}: primary ${h.id} weak motivation ${p.expectCoreMot}=${h.motivation[p.expectCoreMot]}`);
  }

  // Also check zero/no_screen never sneak into alternative matches
  for (const h of res.alternativeMatches) {
    if (p.expectZeroBudget) check(h.budget.initial_setup_min === 0, `${p.id}: alternative ${h.id} violates zero budget (${h.budget.initial_setup_min})`);
    if (p.expectNoScreen) check(!h.requires_screen, `${p.id}: alternative ${h.id} violates no_screen`);
  }

  // Explainability consistency: reasons shouldn't be empty for primary matches
  for (const h of res.primaryMatches.slice(0, 5)) {
    check(h.reasons.length >= 1, `${p.id}: primary ${h.id} missing dynamic reasons`);
  }

  // The same coverage and exclusions apply regardless of questionnaire length.
  const counts = new Map();
  for (const h of res.allScored) {
    const pct = h.matchPercentage;
    check(Number.isInteger(pct) && pct >= 0 && pct <= h.ceiling && [79, 89, 97].includes(h.ceiling),
      `${p.id}: invalid score ${pct} for ${h.id} (cap ${h.ceiling})`);
    if (h.group === 'excluded') continue;
    if (p.prefs.messTolerance === 'clean') check(h.environment.mess_level === 'clean', `${h.id}: not clean`);
    if (pct >= 90) {
      check(h.coreMotivationFit >= 0.85 && h.strongAreas.includes('interest') && new Set(h.strongAreas).size >= 3,
        `${h.id}: missing independent preferences`);
      check(h.criterionDetails.every(d => !d.overrun), `${h.id}: exceptional despite an overrun`);
    }
    if (h.group === 'primary') counts.set(pct, (counts.get(pct) ?? 0) + 1);
  }
  totals.primary += res.primaryMatches.length;
  totals.alternatives += res.alternativeMatches.length;
  totals.exceptional += res.primaryMatches.filter(h => h.matchPercentage >= 90).length;
  totals.maxTie = Math.max(totals.maxTie, ...counts.values());
  if (!res.primaryMatches.length) totals.noPrimary++;
  if (!res.primaryMatches.length && !res.alternativeMatches.length) totals.empty++;

  const top3 = res.primaryMatches.slice(0, 3).map(x => `${x.id}(${x.matchPercentage}%)`).join(', ');
  summaryRows.push(`${p.id.padEnd(28)} [${p.mode.padEnd(8)}] prim=${String(res.primaryMatches.length).padStart(2)} alt=${String(res.alternativeMatches.length).padStart(2)} | ${top3 || '(none)'}`);
}

// Specific check: Sudoku must NOT be in primary or alt for P01_bug_repro
const bugRes = evaluateHobbyRecommendations(HOBBIES, PROFILES[0].prefs, 'quick', { threshold: 75 });
const sudoku = bugRes.allScored.find(x => x.id === 'sudoku-logic-puzzles');
check(sudoku.group === 'excluded', `P01: Sudoku must be excluded, got ${sudoku.group} (${sudoku.matchPercentage}%)`);
check(sudoku.matchPercentage <= 62, `P01: Sudoku score must be capped <=62, got ${sudoku.matchPercentage}%`);

// Extra neutral answers must not give longer tests an advantage.
const sparse = evaluateHobbyRecommendations(HOBBIES, PROFILES[11].prefs, 'quick');
check(sparse.allScored.every(h => h.matchPercentage <= 79), 'Time-only profile cannot exceed 79%');

// Criterion sensitivity check: changing budgetLimit from zero to flexible increases or preserves eligible primary count
const flexCraft = evaluateHobbyRecommendations(HOBBIES, { ...PROFILES[0].prefs, budgetLimit: 'flexible' }, 'quick', { threshold: 75 });
check(flexCraft.primaryMatches.length >= bugRes.primaryMatches.length, `Relaxing budget should not decrease matches (${flexCraft.primaryMatches.length} < ${bugRes.primaryMatches.length})`);

// Multi-select tests
const multiMotRes = evaluateHobbyRecommendations(HOBBIES, {
  interest: ['craft_making', 'mental_focus'],
  budgetLimit: 'zero',
  weeklyHours: 5,
  screenAttitude: 'no_screen',
  location: 'indoor_desk',
  physicalIntensity: 'sedentary',
  messTolerance: 'clean',
  noiseTolerance: 'silent',
}, 'quick', { threshold: 75 });
const origItem = multiMotRes.allScored.find(x => x.id === 'origami-folding');
const sudItem = multiMotRes.allScored.find(x => x.id === 'sudoku-logic-puzzles');
check(multiMotRes.primaryMatches.length > 0, 'Multi-motivation should return primary matches');
check(origItem && sudItem && origItem.score > sudItem.score, `Dual-motivation origami (${origItem?.matchPercentage}%) should outscore single-axis sudoku (${sudItem?.matchPercentage}%)`);
check(sudItem && !sudItem.isCoreMotivationMismatch, 'Sudoku must not be marked core motivation mismatch when mental_focus is also selected');

const multiLocRes = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'any',
  budgetLimit: 'flexible',
  weeklyHours: 5,
  screenAttitude: 'no_screen',
  location: ['indoor_desk', 'outdoor'],
  physicalIntensity: ['sedentary', 'light'],
  messTolerance: 'heavy',
  noiseTolerance: 'any',
}, 'quick', { threshold: 75 });
const outdoorMatch = multiLocRes.allScored.find(x => x.environment.location === 'outdoor' && !x.requires_screen);
check(outdoorMatch && !outdoorMatch.hardViolations.some(v => v.includes('Masanda çalışmak')), 'Multi-location including outdoor must not trigger indoor_desk hard violation');
check(multiLocRes.allScored.some(x => x.environment.location === 'indoor_desk' && x.scoreBreakdown.location.fit === 1), 'Multi-location should award fit=1 to indoor_desk');
check(multiLocRes.allScored.some(x => x.environment.location === 'outdoor' && x.scoreBreakdown.location.fit === 1), 'Multi-location should award fit=1 to outdoor');
check(multiLocRes.allScored.some(x => (x.motivation?.physical_movement ?? 0) <= 0.25 && x.scoreBreakdown.physical.fit === 1), 'Multi-physical should award fit=1 to sedentary');
check(multiLocRes.allScored.some(x => (x.motivation?.physical_movement ?? 0) > 0.25 && (x.motivation?.physical_movement ?? 0) <= 0.6 && x.scoreBreakdown.physical.fit === 1), 'Multi-physical should award fit=1 to light');

const allLocSelected = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'craft_making',
  location: ['indoor_desk', 'indoor_room', 'outdoor', 'specialized_venue'],
}, 'quick', { threshold: 75 });
const anyLocSelected = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'craft_making',
  location: 'any',
}, 'quick', { threshold: 75 });
check(
  allLocSelected.activeCriteriaCount === anyLocSelected.activeCriteriaCount &&
  allLocSelected.primaryMatches.map(x => x.id).join(',') === anyLocSelected.primaryMatches.map(x => x.id).join(','),
  'Selecting all location options must behave identically to location=any'
);

const multiPriorityRes = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'any',
  budgetLimit: 'zero',
  screenAttitude: 'no_screen',
  priority: ['budget', 'no_screen'],
}, 'detailed', { threshold: 75 });
for (const h of multiPriorityRes.primaryMatches) {
  check(h.budget.initial_setup_min === 0 && !h.requires_screen, `Multi-priority [budget, no_screen] violated by ${h.id}`);
}
check(multiPriorityRes.allScored.filter(x => x.budget.initial_setup_min > 0 && x.requires_screen).every(x => x.hardViolations.length >= 2), 'Hobby violating both priorities should report >=2 hardViolations');

// v6 tests: 20/20 criteria coverage, monthlyBudget, firstWinSpeed, and score spread (anti-clustering)
for (const profileId of ['P04_dorm_student', 'P09_social_active', 'P08_digital_maker_med', 'P11_noise_sensitive']) {
  const p = PROFILES.find(item => item.id === profileId);
  const r = evaluateHobbyRecommendations(HOBBIES, p.prefs, p.mode, { threshold: 75 });
  const sample = r.allScored[0];
  check(
    sample.criterionDetails.every(d => d.hobbyFact !== 'Bu özellik için yeterli bilgi yok.'),
    `${profileId}: all active criteria must resolve real/inferred hobby data (no missing-info fallback)`
  );
}

const monthlyTest = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'any',
  monthlyBudget: 'low',
}, 'balanced', { threshold: 75 });
const zeroMonthlyItem = monthlyTest.allScored.find(x => (x.budget?.monthly_recurring_min ?? 0) === 0);
const overMonthlyItem = monthlyTest.allScored.find(x => (x.budget?.monthly_recurring_min ?? 0) >= MONTHLY_LOW_MAX * 1.5);
check(zeroMonthlyItem && zeroMonthlyItem.scoreBreakdown.monthly.fit === 1, 'monthlyBudget low must give fit=1 to 0 TL monthly hobbies');
check(overMonthlyItem && overMonthlyItem.scoreBreakdown.monthly.fit < 0.7 && overMonthlyItem.scoreBreakdown.monthly.fit !== 0.5, `monthlyBudget low must penalize >=${MONTHLY_LOW_MAX * 1.5} TL monthly hobbies (got ${overMonthlyItem?.scoreBreakdown.monthly.fit})`);

const firstWinTest = evaluateHobbyRecommendations(HOBBIES, {
  interest: 'any',
  firstWinSpeed: 'immediate',
}, 'balanced', { threshold: 75 });
const day1Item = firstWinTest.allScored.find(x => x.time_commitment?.learning_curve_to_first_win === 'immediate_day1');
const week1Item = firstWinTest.allScored.find(x => x.time_commitment?.learning_curve_to_first_win === 'short_1_week');
check(day1Item && week1Item && day1Item.scoreBreakdown.firstWin.fit > week1Item.scoreBreakdown.firstWin.fit, 'firstWinSpeed immediate must rank immediate_day1 above short_1_week');

const typicalBalancedRes = evaluateHobbyRecommendations(HOBBIES, {
  interest: ['craft_making', 'mental_focus'],
  budgetLimit: 'medium',
  weeklyHours: 4,
  screenAttitude: 'no_screen',
  location: ['indoor_desk', 'indoor_room'],
  physicalIntensity: ['sedentary', 'light'],
  messTolerance: 'moderate',
  noiseTolerance: 'moderate',
  sessionLength: 'deep',
  firstWinSpeed: 'patient',
  monthlyBudget: 'low',
  storageFootprint: 'box',
  mentalState: ['zen', 'creative_spark'],
  socialStyle: 'solo',
}, 'balanced', { threshold: 75 });
const scoreCounts = new Map();
for (const h of typicalBalancedRes.primaryMatches) {
  scoreCounts.set(h.matchPercentage, (scoreCounts.get(h.matchPercentage) || 0) + 1);
}
const maxTie = Math.max(0, ...scoreCounts.values());
console.log(`\nTypical balanced spread: primary=${typicalBalancedRes.primaryMatches.length}, distinctScores=${scoreCounts.size}, maxTie=${maxTie}`);
check(scoreCounts.size >= 10, `Expected >=10 distinct scores in typical balanced test, got ${scoreCounts.size}`);
check(maxTie <= 25, `Expected maxTie <=25 in typical balanced test, got ${maxTie}`);

console.log('\n=== 35 SYNTHETIC PROFILE RESULTS ===');
for (const row of summaryRows) console.log(row);
console.log('Distribution:', totals);
console.log(`\nASSERTIONS: PASSED=${passed}, FAILED=${failed}`);
process.exit(failed > 0 ? 1 : 0);
