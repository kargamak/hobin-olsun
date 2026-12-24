import { HOBBIES } from '../src/data/hobbies.js';
import { evaluateHobbyRecommendations, calculateHobbyScores } from '../src/scoringEngine.js';
import { getBudgetTier } from '../src/config/appConfig.js';

const PROFILES = [
  { id: 'P01_bug_repro', label: 'Sorun vakası: El sanatı, 0 TL, 2sa, ekransız, masa, dingin, temiz, sessiz', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'tangible_making' },
  { id: 'P02_zero_student', label: 'Sıfır bütçeli üniversite öğrencisi (zihinsel odak)', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'flexible', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectCoreMot: 'mental_focus' },
  { id: 'P03_detox_dev', label: 'Ekrandan uzaklaşmak isteyen yazılımcı (doğa/hareket)', mode: 'balanced', prefs: { interest: 'physical_movement', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'moderate', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'up_to_200', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'any' }, expectNoScreen: true, expectMaxBudget: 800, expectCoreMot: 'physical_movement' },
  { id: 'P04_dorm_student', label: 'Küçük yurtta yaşayan öğrenci (sessiz, temiz, düşük bütçe)', mode: 'balanced', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: 800, expectCoreMot: 'tangible_making' },
  { id: 'P05_outdoor_explorer', label: 'Açık hava ve keşif tutkunu', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'moderate', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: 800, expectCoreMot: 'discovery_curation' },
  { id: 'P06_craft_lover_med', label: 'El sanatları tutkunu (orta bütçe, ev odası)', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: 2500, expectCoreMot: 'tangible_making' },
  { id: 'P07_digital_creator', label: 'Dijital üretim yapmak isteyen kullanıcı (0 TL)', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectCoreMot: 'digital_making' },
  { id: 'P08_digital_maker_med', label: 'Dijital & donanım üreticisi (orta bütçe)', mode: 'detailed', prefs: { interest: 'digital_creative', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'moderate', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'up_to_200', storageFootprint: 'box', mentalState: 'challenge', socialStyle: 'solo', portability: 'fixed', outputType: 'digital_skill', structureStyle: 'precise', sensoryPreference: 'intellectual', pacingStyle: 'dynamic_variety', priority: 'interest' }, expectMaxBudget: 2500, expectCoreMot: 'digital_making' },
  { id: 'P09_social_active', label: 'Sosyalleşmek isteyen hareketli kullanıcı', mode: 'balanced', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'moderate', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'immediate', monthlyBudget: 'up_to_500', storageFootprint: 'box', mentalState: 'challenge', socialStyle: 'social' }, expectNoScreen: true, expectMaxBudget: 2500, expectCoreMot: 'physical_movement' },
  { id: 'P10_rich_busy', label: 'Yüksek bütçeli, zamanı kısıtlı kullanıcı', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'flexible', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectCoreMot: 'discovery_curation' },
  { id: 'P11_noise_sensitive', label: 'Gürültü hassasiyeti yüksek kullanıcı (kırmızı çizgi)', mode: 'detailed', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'up_to_200', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'solo', portability: 'portable', outputType: 'physical_object', structureStyle: 'forgiving', sensoryPreference: 'tactile', pacingStyle: 'repetitive_flow', priority: 'calm' }, expectNoScreen: true, expectMaxBudget: 800, expectSilent: true, expectCoreMot: 'tangible_making' },
  { id: 'P12_undecided', label: 'Hiçbir tercihi olmayan kararsız kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' } },
  { id: 'P13_undecided_bal', label: 'Kararsız kullanıcı (dengeli test, çoğu fark etmez)', mode: 'balanced', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any', sessionLength: 'any', firstWinSpeed: 'patient', monthlyBudget: 'any', storageFootprint: 'dedicated', mentalState: 'zen', socialStyle: 'any' } },
  { id: 'P14_undecided_det', label: 'Kararsız kullanıcı (detaylı test, her şey açık)', mode: 'detailed', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any', sessionLength: 'any', firstWinSpeed: 'patient', monthlyBudget: 'any', storageFootprint: 'dedicated', mentalState: 'zen', socialStyle: 'any', portability: 'any', outputType: 'any', structureStyle: 'any', sensoryPreference: 'any', pacingStyle: 'any', priority: 'interest' } },
  { id: 'P15_zero_outdoor_move', label: '0 TL açık hava sporcu', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'heavy', noiseTolerance: 'any' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'physical_movement' },
  { id: 'P16_coffee_tea', label: 'Evde tat/koku keşfi (orta bütçe)', mode: 'detailed', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'up_to_500', storageFootprint: 'box', mentalState: 'zen', socialStyle: 'solo', portability: 'fixed', outputType: 'experience_curation', structureStyle: 'forgiving', sensoryPreference: 'gustatory', pacingStyle: 'repetitive_flow', priority: 'interest' }, expectNoScreen: true, expectMaxBudget: 2500 },
  { id: 'P17_zero_creative_desk', label: '0 TL masa başı dijital tasarım', mode: 'balanced', prefs: { interest: 'digital_creative', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'deep', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectZeroBudget: true, expectCoreMot: 'digital_making' },
  { id: 'P18_mind_puzzle', label: 'Bulmaca ve strateji tutkunu (0 TL)', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'mental_focus' },
  { id: 'P19_impossible_combo', label: 'İmkansız/çok dar kombinasyon (0 TL + özel salon + ekranlı)', mode: 'detailed', prefs: { interest: 'physical_movement', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'challenge', socialStyle: 'social', portability: 'portable', outputType: 'physical_object', structureStyle: 'precise', sensoryPreference: 'gustatory', pacingStyle: 'dynamic_variety', priority: 'budget' }, expectZeroBudget: true, expectNoScreen: true },
  { id: 'P20_audio_creator', label: 'Evde ses/müzik üreticisi', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'any' }, expectMaxBudget: 2500, expectCoreMot: 'digital_making' },
  { id: 'P21_wood_leather', label: 'Gürültülü/tozlu zanaat kabul eden üretici', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'light', messTolerance: 'heavy', noiseTolerance: 'moderate' }, expectNoScreen: true, expectMaxBudget: 2500, expectCoreMot: 'tangible_making' },
  { id: 'P22_senior_calm', label: 'Sakin, hafif, düşük maliyetli hobi arayan', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: 800, expectCoreMot: 'mental_focus' },
  { id: 'P23_travel_portable', label: 'Seyahat eden taşınabilir hobi arayan', mode: 'detailed', prefs: { interest: 'collecting_curation', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'clean', noiseTolerance: 'any', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'zen', socialStyle: 'solo', portability: 'portable', outputType: 'experience_curation', structureStyle: 'forgiving', sensoryPreference: 'visual', pacingStyle: 'dynamic_variety', priority: 'portability' }, expectNoScreen: true, expectMaxBudget: 800 },
  { id: 'P24_kitchen_baker', label: 'Mutfak & fermantasyon sever', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_room', physicalIntensity: 'light', messTolerance: 'moderate', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: 800 },
  { id: 'P25_martial_venue', label: 'Özel salonda disiplinli spor', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'specialized_venue', physicalIntensity: 'active', messTolerance: 'clean', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: 2500, expectCoreMot: 'physical_movement' },
  { id: 'P26_free_desk_creative', label: 'Ücretsiz el sanatları, hafta sonu 4 saat', mode: 'quick', prefs: { interest: 'craft_making', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true, expectCoreMot: 'tangible_making' },
  { id: 'P27_low_monthly_zero', label: 'Başlangıç düşük, aylık gider sıfır', mode: 'balanced', prefs: { interest: 'mental_focus', budgetLimit: 'low', weeklyHours: 4, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'challenge', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: 800, expectZeroMonthly: true },
  { id: 'P28_photo_collector', label: 'Görsel odaklı sokak/analog keşifçi', mode: 'balanced', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 4, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'light', messTolerance: 'clean', noiseTolerance: 'any', sessionLength: 'deep', firstWinSpeed: 'patient', monthlyBudget: 'up_to_200', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: 2500 },
  { id: 'P29_beginner_fast_win', label: 'Sabırsız yeni başlayan (hemen ilk günde sonuç)', mode: 'balanced', prefs: { interest: 'craft_making', budgetLimit: 'low', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent', sessionLength: 'micro', firstWinSpeed: 'immediate', monthlyBudget: 'none', storageFootprint: 'pocket', mentalState: 'creative_spark', socialStyle: 'solo' }, expectNoScreen: true, expectMaxBudget: 800, expectZeroMonthly: true },
  { id: 'P30_water_sports', label: 'Su / açık hava aktif hafta sonu', mode: 'quick', prefs: { interest: 'physical_movement', budgetLimit: 'medium', weeklyHours: 7, screenAttitude: 'no_screen', location: 'outdoor', physicalIntensity: 'active', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true, expectMaxBudget: 2500 },
  { id: 'P31_vintage_collector', label: 'Tarihi/koleksiyon meraklısı', mode: 'quick', prefs: { interest: 'collecting_curation', budgetLimit: 'medium', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectNoScreen: true, expectMaxBudget: 2500 },
  { id: 'P32_mind_zen_night', label: 'Gece yatmadan önce dingin zihin', mode: 'quick', prefs: { interest: 'mental_focus', budgetLimit: 'zero', weeklyHours: 2, screenAttitude: 'no_screen', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectZeroBudget: true, expectNoScreen: true },
  { id: 'P33_deep_tech_hours', label: 'Haftada 7 saat teknik proje üreticisi', mode: 'quick', prefs: { interest: 'digital_creative', budgetLimit: 'low', weeklyHours: 7, screenAttitude: 'screen_preferred', location: 'indoor_desk', physicalIntensity: 'sedentary', messTolerance: 'clean', noiseTolerance: 'silent' }, expectMaxBudget: 800 },
  { id: 'P34_flex_everything_no_screen', label: 'Sadece sıfır ekran kısıtı olan kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'flexible', weeklyHours: 4, screenAttitude: 'no_screen', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' }, expectNoScreen: true },
  { id: 'P35_zero_budget_only', label: 'Sadece 0 TL kısıtı olan kullanıcı', mode: 'quick', prefs: { interest: 'any', budgetLimit: 'zero', weeklyHours: 4, screenAttitude: 'flexible', location: 'any', physicalIntensity: 'flexible', messTolerance: 'heavy', noiseTolerance: 'any' }, expectZeroBudget: true },
];

let failed = 0;
let passed = 0;
const summaryRows = [];

function check(cond, msg) {
  if (!cond) { failed++; console.log('  FAIL:', msg); return false; }
  passed++; return true;
}

// Budget boundary unit tests
for (const [amt, expected] of [[0, 'free'], [1, 'low'], [800, 'low'], [801, 'medium'], [2500, 'medium'], [2501, 'high']]) {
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
    if (p.expectMaxBudget !== undefined) check(h.budget.initial_setup_min <= p.expectMaxBudget, `${p.id}: primary ${h.id} exceeds max budget ${p.expectMaxBudget} (${h.budget.initial_setup_min})`);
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

  // Score range sanity
  for (const h of res.allScored) {
    check(h.matchPercentage >= 0 && h.matchPercentage <= 100 && !Number.isNaN(h.matchPercentage), `${p.id}: invalid score ${h.matchPercentage} for ${h.id}`);
  }

  const top3 = res.primaryMatches.slice(0, 3).map(x => `${x.id}(${x.matchPercentage}%)`).join(', ');
  summaryRows.push(`${p.id.padEnd(28)} [${p.mode.padEnd(8)}] prim=${String(res.primaryMatches.length).padStart(2)} alt=${String(res.alternativeMatches.length).padStart(2)} | ${top3 || '(none)'}`);
}

// Specific check: Sudoku must NOT be in primary or alt for P01_bug_repro
const bugRes = evaluateHobbyRecommendations(HOBBIES, PROFILES[0].prefs, 'quick', { threshold: 75 });
const sudoku = bugRes.allScored.find(x => x.id === 'sudoku-logic-puzzles');
check(sudoku.group === 'excluded', `P01: Sudoku must be excluded, got ${sudoku.group} (${sudoku.matchPercentage}%)`);
check(sudoku.matchPercentage <= 62, `P01: Sudoku score must be capped <=62, got ${sudoku.matchPercentage}%`);

// Test Quick vs Balanced vs Detailed non-deflation check for undecided user
const uQ = evaluateHobbyRecommendations(HOBBIES, PROFILES[11].prefs, 'quick', { threshold: 75 });
const uB = evaluateHobbyRecommendations(HOBBIES, PROFILES[12].prefs, 'balanced', { threshold: 75 });
const uD = evaluateHobbyRecommendations(HOBBIES, PROFILES[13].prefs, 'detailed', { threshold: 75 });
const avg = arr => Math.round(arr.slice(0, 10).reduce((s, x) => s + x.matchPercentage, 0) / Math.min(10, arr.length));
console.log(`\nUndecided avg top-10: quick=${avg(uQ.allScored)}%, balanced=${avg(uB.allScored)}%, detailed=${avg(uD.allScored)}%`);

// Criterion sensitivity check: changing budgetLimit from zero to flexible increases or preserves eligible primary count
const flexCraft = evaluateHobbyRecommendations(HOBBIES, { ...PROFILES[0].prefs, budgetLimit: 'flexible' }, 'quick', { threshold: 75 });
check(flexCraft.primaryMatches.length >= bugRes.primaryMatches.length, `Relaxing budget should not decrease matches (${flexCraft.primaryMatches.length} < ${bugRes.primaryMatches.length})`);

console.log('\n=== 35 SYNTHETIC PROFILE RESULTS ===');
for (const row of summaryRows) console.log(row);
console.log(`\nASSERTIONS: PASSED=${passed}, FAILED=${failed}`);
process.exit(failed > 0 ? 1 : 0);
