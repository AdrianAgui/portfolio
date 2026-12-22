export function yearsSince(date: Date, today = new Date()): number {
  const years = today.getFullYear() - date.getFullYear();
  const anniversary = new Date(today.getFullYear(), date.getMonth(), date.getDate());
  return today < anniversary ? years - 1 : years;
}
