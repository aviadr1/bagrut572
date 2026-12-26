/** Lesson completion marks, kept in this browser only. */
const KEY = 'bagrut572:lessons-done';

function read(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function isLessonDone(id: string): boolean {
  return read().includes(id);
}

export function setLessonDone(id: string, done: boolean): void {
  const rest = read().filter((x) => x !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(done ? [...rest, id] : rest));
  } catch {
    /* private mode or full storage: the mark is lost, the page still works */
  }
}
