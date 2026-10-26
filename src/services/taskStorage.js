// Persistence layer — reads and writes tasks to the browser's localStorage.
// Called by App.jsx whenever tasks are loaded, added, edited, or deleted.

const STORAGE_KEY = 'taskflow-tasks';

// Load saved tasks from localStorage. Returns null if nothing is saved yet.
export function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored === null) {
    return null;
  }

  return JSON.parse(stored);
}

// Save the full task list to localStorage so it survives page refreshes.
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
