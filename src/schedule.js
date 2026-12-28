// Hem tam hobi kaydı hem de tarayıcıya gönderilen kısa katalog kaydı için.
export function scheduleFor(hobby) {
  if (hobby.schedule) return hobby.schedule;
  const days = hobby.seven_day_plan ?? [];
  const minutes = days.map(day => Number(day.duration_minutes) || 0);
  const total = minutes.reduce((sum, duration) => sum + duration, 0);
  const minimum = hobby.time_commitment?.min_hours_weekly;
  const hours = minimum == null && !total ? null : Math.max(Number(minimum) || 0, total / 60);
  return { hours, longest: Math.max(0, ...minutes), total };
}

export function formatHours(hours) {
  const minutes = Math.round(hours * 60);
  const whole = Math.floor(minutes / 60);
  const part = minutes % 60;
  return [whole && `${whole} saat`, part && `${part} dk`].filter(Boolean).join(' ') || '0 dk';
}
