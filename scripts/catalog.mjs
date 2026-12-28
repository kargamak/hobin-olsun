import { scheduleFor } from '../src/schedule.js';

// Keep search and scoring synchronous. Download long guides only on a detail request.
export function previewHobby(h) {
  const { id, name, category, categoryNameTr, shortDescription, imageUrl, imageAlt, tags,
    difficulty, requires_screen, motivation, time_commitment, environment } = h;
  const { initial_setup_min, monthly_recurring_min } = h.budget;
  return {
    id, name, category, categoryNameTr, shortDescription, imageUrl, imageAlt, tags,
    difficulty, requires_screen, motivation, time_commitment, environment,
    budget: { initial_setup_min, monthly_recurring_min },
    mandatoryCount: h.starter_kit.filter(k => k.is_mandatory).length,
    materials: [...h.starter_kit.map(k => k.item), h.first_try_guide.materials_needed].join(' '),
    schedule: scheduleFor(h),
  };
}

export function detailFields(h) {
  const { budget, starter_kit, first_try_guide, seven_day_plan, learning_resources, common_mistakes, quit_reasons } = h;
  return { budget, starter_kit, first_try_guide, seven_day_plan, learning_resources, common_mistakes, quit_reasons };
}
