import assert from 'node:assert/strict';
import { planText } from '../src/details.js';
import { HOBBIES } from '../src/data/hobbies.js';
import { evaluateHobbyRecommendations as evaluate } from '../src/scoringEngine.js';
import { previewHobby, detailFields } from './catalog.mjs';

const previews = HOBBIES.map(previewHobby);
for (const [i, h] of HOBBIES.entries()) {
  const view = previews[i];
  assert.equal(view.id, h.id);
  assert.ok(!view.seven_day_plan && !view.first_try_guide);
  assert.ok(view.materials.includes(h.first_try_guide.materials_needed));
  assert.ok(h.starter_kit.every(k => view.materials.includes(k.item)));
  const detail = { ...view, ...detailFields(h) };
  const copied = planText(detail);
  for (const day of h.seven_day_plan) {
    assert.ok(copied.includes(day.title) && copied.includes(day.activity) && copied.includes(day.goal), h.id);
  }
  if (h.first_try_guide.safety_note) assert.ok(copied.includes(h.first_try_guide.safety_note));
  for (const key of ['budget','starter_kit','seven_day_plan','first_try_guide','learning_resources','common_mistakes','quit_reasons']) {
    assert.deepEqual(detail[key], h[key], h.id + ' ' + key);
  }
}
const prefs = { interest: ['mental_focus', 'craft_making'], location: ['indoor_room', 'indoor_desk'],
  socialStyle: 'solo', weeklyHours: 2, sessionLength: 'micro', budgetLimit: '1500',
  monthlyBudget: '500', screenAttitude: 'no_screen', mentalState: ['challenge', 'creative_spark'],
  physicalIntensity: 'sedentary', messTolerance: 'moderate', noiseTolerance: 'silent', storageFootprint: 'pocket',
  firstWinSpeed: 'immediate', portability: 'portable', pacingStyle: 'repetitive_flow', outputType: 'physical_object',
  structureStyle: 'precise', sensoryPreference: ['visual', 'tactile'], priority: ['budget', 'time'] };
const compare = rows => evaluate(rows, prefs, 'detailed').allScored.map(h =>
  [h.id, h.score, h.group, h.strongAreas, h.reasons, h.caveats]);
assert.deepEqual(compare(previews), compare(HOBBIES));
console.log('Catalog and scoring parity passed.');
