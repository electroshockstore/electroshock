const EVERY_DAY_LABELS = new Set(['todos los días', 'todos los dias']);
const INCLUDED_WEEKEND_LABELS = new Set(['disponible', 'también', 'tambien', 'sí', 'si']);

/**
 * Returns the weekend note only when it adds information beyond "open every day".
 * "Todos los días" + "Disponible" is redundant and should not be rendered.
 */
export function getWeekendNote(days, weekendSchedule) {
  const value = typeof weekendSchedule === 'string' ? weekendSchedule.trim() : '';
  if (!value) return null;

  const normalizedDays = typeof days === 'string' ? days.trim().toLowerCase() : '';
  const normalizedValue = value.toLowerCase();

  if (EVERY_DAY_LABELS.has(normalizedDays) && INCLUDED_WEEKEND_LABELS.has(normalizedValue)) {
    return null;
  }

  return value;
}
