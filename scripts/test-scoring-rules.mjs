import assert from 'node:assert/strict';
import { choicesFor, getActiveSteps, restoreAnswers } from '../src/quiz.js';
import { scheduleFor } from '../src/schedule.js';
import { HOBBIES } from '../src/data/hobbies.js';
import { BUDGET_TIERS, MONTHLY_BUDGET_TIERS } from '../src/config/appConfig.js';
import { evaluateHobbyRecommendations as evaluate, isHardConstraintViolated } from '../src/scoringEngine.js';

const LOW_MAX = BUDGET_TIERS.low.max;
const MED_MAX = BUDGET_TIERS.medium.max;
const M_LOW = MONTHLY_BUDGET_TIERS.low.max;
const M_MED = MONTHLY_BUDGET_TIERS.medium.max;

const example = {
  name: 'Örnek', category: 'craft_making', requires_screen: false,
  motivation: { tangible_making: 1 },
  budget: { initial_setup_min: 0, monthly_recurring_min: 0 },
  time_commitment: { min_hours_weekly: 1, learning_curve_to_first_win: 'short_1_week' },
  environment: { location: 'indoor_desk', noise_level: 'silent', mess_level: 'clean', social_dynamic: 'solo' },
};
const goal = { interest: 'craft_making', location: 'indoor_desk', socialStyle: 'solo' };
function score(prefs, { setup = 0, monthly = 0, hours = 1, env = {}, screen = false } = {}, threshold = 75) {
  const hobby = {
    ...example, requires_screen: screen,
    budget: { initial_setup_min: setup, monthly_recurring_min: monthly },
    time_commitment: { ...example.time_commitment, min_hours_weekly: hours },
    environment: { ...example.environment, ...env },
  };
  const [h] = evaluate([hobby], prefs, 'detailed', { threshold }).allScored;
  assert.equal(isHardConstraintViolated(hobby, prefs), !!h.hardViolations.length);
  return h;
}

// No evidence, only restrictions, a single goal, and independent supporting preferences.
const neutral = evaluate(HOBBIES, { interest: 'any', budgetLimit: 'flexible', weeklyHours: 'any' });
assert.equal(neutral.activeCriteriaCount, 0);
assert.equal(neutral.excludedCount, HOBBIES.length);
const zero = { budgetLimit: 'zero', monthlyBudget: 'none', screenAttitude: 'no_screen', messTolerance: 'clean' };
assert.equal(score(zero).matchPercentage, 79);
assert.equal(score({ interest: 'craft_making', budgetLimit: 'zero' }).matchPercentage, 89);
assert.equal(score(goal).matchPercentage, 97);
assert.equal(score({ ...goal, location: 'outdoor' }).ceiling, 89);
assert.equal(score({ ...goal, interest: 'any' }).ceiling, 89);
assert.equal(score({ ...goal, socialStyle: 'social' }, { env: { social_dynamic: 'hybrid' } }).ceiling, 97);
assert.equal(score({ ...goal, socialStyle: 'social' }).ceiling, 89);
const repeated = { interest: ['craft_making'], outputType: ['physical_object'], sensoryPreference: ['tactile'] };
assert.deepEqual(score(repeated).strongAreas, ['interest']);
assert.ok(evaluate(HOBBIES, repeated, 'detailed').allScored.every(h => h.matchPercentage <= 89));
const grouped = score({ ...goal, ...repeated });
assert.ok(Math.abs(grouped.criterionDetails.reduce((sum, d) => sum + d.contributionPercent, 0) - 100) < 1e-8);
assert.equal(grouped.scoreBreakdown.location.contributionPercent, score(goal).scoreBreakdown.location.contributionPercent);
const missing = score(goal, { env: { social_dynamic: null } });
assert.equal(missing.scoreBreakdown.socialStyle.contributionPercent, 0);
assert.equal(missing.ceiling, 89);

// A fixed workspace only uses location. A genuinely portable hobby uses extra facts.
const desk = { interest: 'craft_making', location: 'indoor_desk' };
const fixedDesk = score({ ...desk, portability: 'fixed' });
assert.deepEqual(fixedDesk.strongAreas, ['interest', 'location']);
assert.equal(fixedDesk.score, score(desk).score);
const { location, portability } = fixedDesk.scoreBreakdown;
assert.ok(Math.abs(location.contributionPercent + portability.contributionPercent
  - score(desk).scoreBreakdown.location.contributionPercent) < 1e-8);
assert.equal(score({ ...desk, portability: 'portable' }).ceiling, 97);
assert.equal(score({ ...goal, portability: 'fixed' }).ceiling, 97);
assert.equal(score({ ...desk, portability: 'fixed' }, { env: { location: null } }).scoreBreakdown.portability.known, false);
for (const place of ['indoor_room', 'specialized_venue', 'outdoor']) {
  const atHome = place === 'indoor_room';
  const fixed = evaluate(HOBBIES, {
    interest: [atHome ? 'craft_making' : 'physical_movement'], location: [place], portability: 'fixed',
  }, 'detailed');
  assert.ok(fixed.allScored.every(h => h.matchPercentage <= 89));
  const atPlace = fixed.allScored.filter(h => h.environment.location === place);
  assert.ok(atPlace.length > 0);
  assert.ok(atPlace.every(h => (h.scoreBreakdown.portability.status === 'match') === atHome));
}

// A weak preference reduces the score. Only an explicit red line should veto a match.
const weakGoal = { ...example, motivation: { tangible_making: 0.4 } };
const weakPrefs = { ...goal, budgetLimit: 'low', weeklyHours: 4, noiseTolerance: 'silent' };
const weak = evaluate([weakGoal], weakPrefs, 'detailed', { threshold: 60 }).allScored[0];
assert.ok(weak.matchPercentage < 60 && weak.matchPercentage >= 40);
assert.equal(weak.group, 'alternative');
assert.equal(evaluate([weakGoal], { ...weakPrefs, priority: 'interest' }, 'detailed',
  { threshold: 60 }).allScored[0].group, 'excluded');

// A stated limit does not provide extra evidence for exceptional interest.
assert.equal(score({ interest: 'craft_making', budgetLimit: 'medium', weeklyHours: 4 }).ceiling, 89);
assert.equal(score({ ...goal, weeklyHours: 4 }, { hours: 5 }).ceiling, 89);
assert.equal(score({ ...goal, weeklyHours: 4 }, { hours: 4 }).ceiling, 97);

// Red lines apply to both lists, even at the lowest threshold.
for (const [prefs, facts] of [
  [{ budgetLimit: 'zero' }, { setup: 1 }],
  [{ monthlyBudget: 'none' }, { monthly: 1 }],
  [{ screenAttitude: 'no_screen' }, { screen: true }],
  [{ messTolerance: 'clean' }, { env: { mess_level: 'moderate' } }],
  [{ messTolerance: 'clean' }, { env: { mess_level: 'dust_chemical_heavy' } }],
  [{ messTolerance: 'moderate', priority: 'calm' }, { env: { mess_level: 'dust_chemical_heavy' } }],
  [{ noiseTolerance: 'silent', priority: 'calm' }, { env: { noise_level: 'moderate' } }],
  [{ weeklyHours: 4, priority: 'time' }, { hours: 5 }],
  [{ budgetLimit: 'medium', priority: 'budget' }, { setup: MED_MAX + 1 }],
  [{ monthlyBudget: 'medium', priority: ['budget', 'time'] }, { monthly: M_MED + 1 }],
  [{ firstWinSpeed: 'immediate', priority: 'firstWin' }, {}],
  [{ priority: 'firstWin' }, {}],
  [{ firstWinSpeed: 'patient', priority: 'firstWin' }, {}],
  [{ priority: 'calm' }, { env: { noise_level: null } }],
  [{ noiseTolerance: 'silent', messTolerance: 'heavy', priority: 'calm' }, { env: { mess_level: 'moderate' } }],
  [{ portability: 'any', priority: 'portability' }, { env: { location: 'specialized_venue' } }],
  [{ interest: 'any', priority: 'interest' }, {}],
  [{ location: ['outdoor', 'indoor_desk', 'indoor_room', 'specialized_venue'], priority: 'location' }, {}],
  [{ weeklyHours: 'any', priority: 'time' }, {}],
  [{ budgetLimit: 'flexible', monthlyBudget: 'any', priority: 'budget' }, {}],
  [{ location: 'outdoor', priority: 'location' }, {}],
]) {
  const h = score({ ...goal, ...prefs }, facts, 40);
  assert.equal(h.group, 'excluded', JSON.stringify(prefs));
  assert.ok(h.hardViolations.length);
}

// A red line filters even if the earlier question was skipped or neutral.
// It must never add weight, a reason, or an independent area to the score.
const neutralPrefs = {
  interest: ['craft_making'], location: ['indoor_room'], socialStyle: 'solo',
  noiseTolerance: 'any', messTolerance: 'heavy', firstWinSpeed: 'any',
};
const strictPrefs = { ...neutralPrefs, priority: ['calm', 'firstWin'] };
const strict = evaluate(HOBBIES, strictPrefs, 'detailed', { threshold: 40 });
assert.equal(strict.activeCriteriaCount, 3);
assert.ok(strict.primaryMatches.length > 0);
for (const h of strict.allScored) {
  const eligible = h.environment.noise_level === 'silent' && h.environment.mess_level === 'clean'
    && h.time_commitment.learning_curve_to_first_win === 'immediate_day1';
  assert.equal(h.hardViolations.length === 0, eligible, h.id);
  if (!eligible) assert.equal(h.group, 'excluded', h.id);
}
assert.equal(strict.allScored.find(h => h.id === 'pottery-craft').group, 'excluded');
const quiet = score({ ...goal, priority: 'calm' });
assert.equal(quiet.group, 'primary');
assert.deepEqual(quiet.criterionDetails, score(goal).criterionDetails);
assert.equal(quiet.score, score(goal).score);
assert.equal(score({ ...goal, noiseTolerance: 'moderate', priority: 'calm' },
  { env: { noise_level: 'moderate', mess_level: 'clean' } }).group, 'primary');

// Tolerances are inclusive and are evaluated before rounding the displayed score.
for (const [prefs, field, boundary, key] of [
  [{ budgetLimit: 'low' }, 'setup', Math.round(LOW_MAX * 1.1), 'budget'],
  [{ budgetLimit: 'medium' }, 'setup', Math.round(MED_MAX * 1.1), 'budget'],
  [{ monthlyBudget: 'low' }, 'monthly', Math.round(M_LOW * 1.1), 'monthly'],
  [{ monthlyBudget: 'medium' }, 'monthly', Math.round(M_MED * 1.1), 'monthly'],
  [{ monthlyBudget: 'up_to_200' }, 'monthly', 220, 'monthly'],
  [{ monthlyBudget: 'up_to_500' }, 'monthly', 550, 'monthly'],
  [{ weeklyHours: 4 }, 'hours', 5, 'time'],
]) {
  const delta = field === 'hours' ? 0.01 : 1;
  const get = (amount, threshold) => score({ ...goal, ...prefs }, { [field]: amount }, threshold);
  const at = get(boundary);
  assert.equal(at.group, 'primary');
  assert.ok(at.matchPercentage < 90);
  assert.equal(at.scoreBreakdown[key].reason, '');
  assert.equal(at.caveats[0], at.scoreBreakdown[key].caveat);
  assert.ok(get(boundary - delta).score > at.score);
  assert.equal(get(boundary - delta).group, 'primary');
  assert.ok(get(boundary + delta).score < at.score);
  assert.equal(get(boundary + delta, 40).group, 'alternative');
}

const mixed = score({ ...goal, monthlyBudget: 'low', budgetLimit: 'low' }, { setup: LOW_MAX + 10, monthly: M_LOW + 100 });
assert.equal(mixed.group, 'alternative');
assert.match(mixed.caveats[0], /Aylık/);
assert.match(mixed.caveats[1], /Başlangıç/);
const timePrefs = { ...goal, weeklyHours: 2 };
const two = score(timePrefs, { hours: 2 });
const three = score(timePrefs, { hours: 3 });
const four = score(timePrefs, { hours: 4 });
assert.ok(two.score > three.score && three.score > four.score);
assert.equal(three.group, 'alternative');
assert.match(three.caveats[0], /1 saat daha/);
assert.equal(three.scoreBreakdown.time.fit, 0.6);
assert.equal(two.scoreBreakdown.time.fit, 0.9);
assert.equal(four.scoreBreakdown.time.fit, 0.45);
assert.ok(Math.abs(three.score - 89 * (1 - Math.sqrt(15 / 63 * 0.4 ** 2))) < 1e-8);
assert.ok(three.scoreBreakdown.time.overrun.ratio === 0.5);
assert.equal(score({ ...goal, weeklyHours: 6 }, { hours: 8 }).alternativeOnly, false);
assert.equal(score(zero, {}, 90).group, 'alternative');
assert.equal(evaluate([example], zero, 'balanced', { threshold: 90 }).meta.maxCeiling, 79);
assert.equal(evaluate([example], goal).meta.threshold, 75);
assert.equal(score({ weeklyHours: 2 }, { hours: 4 }, 40).group, 'excluded');

// Compare every hobby, including ordering and lists, when extra questions are neutral.
const focus = { interest: 'mental_focus', budgetLimit: 'zero' };
const snapshot = result => result.allScored.map(h => [h.id, h.score, h.group]);
const quick = evaluate(HOBBIES, focus, 'quick');
for (const mode of ['balanced', 'detailed']) {
  const more = evaluate(HOBBIES, { ...focus, mentalState: 'any', storageFootprint: 'dedicated',
    monthlyBudget: 'any', socialStyle: 'any', outputType: 'any', priority: 'any' }, mode);
  assert.deepEqual(snapshot(more), snapshot(quick));
}
assert.ok(quick.allScored.find(h => h.id === 'sudoku-logic-puzzles').matchPercentage <= 89);
assert.ok(evaluate(HOBBIES, zero, 'detailed').allScored.every(h => h.matchPercentage <= 79));

// Multi-select answers are sets. Ties must produce the same areas, explanations and ranking.
for (const prefs of [
  { ...focus, location: ['indoor_desk'], mentalState: ['challenge', 'creative_spark'] },
  { ...focus, location: ['indoor_desk'], noiseTolerance: 'silent', socialStyle: 'social',
    budgetLimit: 'flexible', weeklyHours: '3', sensoryPreference: ['visual', 'intellectual'] },
  { interest: ['mental_focus', 'craft_making'], location: ['indoor_room', 'indoor_desk'],
    physicalIntensity: ['light', 'sedentary'], outputType: ['physical_object', 'digital_skill'],
    priority: ['interest', 'location'] },
]) {
  const reversed = Object.fromEntries(Object.entries(prefs).map(([key, value]) =>
    [key, Array.isArray(value) ? [...value].reverse() : value]));
  const forward = evaluate(HOBBIES, prefs, 'detailed');
  const backward = evaluate(HOBBIES, reversed, 'detailed');
  assert.deepEqual(forward.meta, backward.meta);
  forward.allScored.forEach((h, i) => assert.deepEqual(h, backward.allScored[i], h.id));
}

const craft = evaluate(HOBBIES, { ...zero, interest: 'craft_making', budgetLimit: 'low', monthlyBudget: 'any',
  weeklyHours: '2', location: ['indoor_room'], physicalIntensity: ['sedentary'], noiseTolerance: 'silent' });
const getHobby = id => craft.allScored.find(h => h.id === id);
assert.equal(getHobby('pottery-craft').group, 'excluded');
assert.equal(getHobby('tie-dye-textile').group, 'excluded');
assert.equal(getHobby('gorunur-onarim').group, 'primary');
assert.equal(craft.allScored.find(h => h.name === 'Şiş örgüsü').group, 'alternative');
assert.ok(craft.primaryMatches.every(h => h.time_commitment.min_hours_weekly <= 2 && h.environment.mess_level === 'clean'));
// Saved budgets must stay selectable and never silently increase.
for (const [key, old, expected] of [['budgetLimit', 'low', '800'], ['budgetLimit', 'medium', '2500'],
  ['monthlyBudget', 'up_to_200', '200'], ['monthlyBudget', 'up_to_500', '500']]) {
  const saved = restoreAnswers({ [key]: old });
  assert.equal(saved[key], expected);
  assert.deepEqual(restoreAnswers(saved), saved);
  const step = getActiveSteps('detailed').find(s => s.key === key);
  assert.ok(choicesFor(step, saved).some(c => c.value === expected));
  const cost = key === 'budgetLimit' ? 'setup' : 'monthly';
  assert.equal(score({ ...goal, ...saved, priority: 'budget' }, { [cost]: Number(expected) + 1 }).group, 'excluded');
}

const screenFree = evaluate(HOBBIES, { priority: 'no_screen' }, 'detailed');
assert.ok(screenFree.filterOnly);
assert.equal(screenFree.filteredMatches.length, HOBBIES.filter(h => !h.requires_screen).length);
assert.ok(screenFree.filteredMatches.every(h => !h.requires_screen));
assert.equal(screenFree.filteredMatches.length + screenFree.excludedCount, HOBBIES.length);
assert.ok(screenFree.filteredMatches.length > 0);
assert.ok(!evaluate(HOBBIES, {}).filterOnly);
for (const id of ['geocaching', 'k-pop-koreografisi', 'film-kulubu-ve-film-cozumleme']) {
  const h = HOBBIES.find(h => h.id === id);
  assert.ok(isHardConstraintViolated(h, { screenAttitude: 'no_screen' }), id);
}

const pasta = HOBBIES.find(h => h.id === 'taze-makarna-yapimi');
assert.equal(scheduleFor(pasta).total, 190);
assert.ok(isHardConstraintViolated(pasta, { weeklyHours: 2, priority: 'time' }));
for (const sessionLength of ['micro', 'deep']) {
  const prefs = { sessionLength, priority: 'time' };
  const result = evaluate(HOBBIES, prefs, 'detailed');
  assert.ok(result.primaryMatches.length);
  for (const h of result.allScored) {
    const longest = Math.max(...h.seven_day_plan.map(d => d.duration_minutes));
    assert.equal(h.group === 'excluded', sessionLength === 'micro' ? longest > 30 : longest < 60, h.id);
    assert.ok(scheduleFor(h).hours * 60 >= scheduleFor(h).total - 1e-8);
  }
}
console.log('Scoring rules and catalog examples passed.');
