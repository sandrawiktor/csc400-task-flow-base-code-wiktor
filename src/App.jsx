// Root component — holds all task data and coordinates the child components.
//
// Project flow:
//   1. App loads tasks from localStorage (or sample data on first visit)
//   2. TaskForm collects user input and calls handleSave
//   3. App updates its tasks state and saves to localStorage
//   4. TaskList re-renders with the updated tasks array
//   5. Each task is displayed by a TaskItem

import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { loadTasks, saveTasks } from './services/taskStorage.js';

// Shown on the very first visit when localStorage has no saved tasks
const SAMPLE_TASKS = [
  {
    id: crypto.randomUUID(),
    title: 'Buy groceries',
    description: 'Milk, eggs, bread, and coffee.',
    dueDate: '2026-07-20',
    priority: 'medium',
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    title: 'Finish project report',
    description: 'Write the summary section and proofread.',
    dueDate: '2026-07-18',
    priority: 'high',
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    title: 'Call the dentist',
    description: 'Schedule a cleaning appointment.',
    dueDate: '2026-07-25',
    priority: 'low',
    completed: true,
  },
];

// Load saved tasks on startup, or seed sample data if none exist
function getInitialTasks() {
  const stored = loadTasks();

  if (stored === null) {
    saveTasks(SAMPLE_TASKS);
    return SAMPLE_TASKS;
  }

  return stored;
}

const FILTER_EMPTY_MESSAGES = {
  all: 'No tasks yet. Add one above.',
  active: 'No incomplete tasks.',
  completed: 'No complete tasks.',
};

// Side-view sheep outline — stroke color distinguishes All / Incomplete / Complete
function SheepIcon({ color }) {
  return (
    <svg
      className="sheep-icon"
      viewBox="0 0 48 40"
      width="36"
      height="30"
      fill="none"
      aria-hidden="true"
    >
      {/* Fluffy body */}
      <ellipse
        cx="22"
        cy="20"
        rx="14"
        ry="10"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Head */}
      <ellipse
        cx="36"
        cy="16"
        rx="6"
        ry="5"
        stroke={color}
        strokeWidth="2"
      />
      {/* Ear */}
      <path
        d="M33 12 Q31 7 35 8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Eye and nose */}
      <circle cx="38" cy="15" r="1.2" fill={color} />
      <circle cx="41" cy="17" r="0.9" fill={color} />
      {/* Legs */}
      <path
        d="M14 28 V36 M20 29 V37 M26 29 V37 M31 28 V36"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Tail */}
      <path
        d="M9 18 Q5 14 7 12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function App() {
  // Master task list — when this changes, React re-renders the UI
  const [tasks, setTasks] = useState(getInitialTasks);
  // Tracks which task is being edited (null = adding a new task)
  const [editingTask, setEditingTask] = useState(null);
  // UI-only filter: 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState('all');

  // Called by TaskForm on submit — adds a new task or updates an existing one
  function handleSave(taskData) {
    let updatedTasks;

    if (editingTask) {
      // Edit path: replace the matching task in the array
      updatedTasks = tasks.map((task) =>
        task.id === editingTask.id
          ? {
              ...task,
              title: taskData.title,
              description: taskData.description,
              dueDate: taskData.dueDate,
              priority: taskData.priority,
            }
          : task
      );
      setEditingTask(null);
    } else {
      // Add path: create a new task and append it to the list
      const newTask = {
        id: crypto.randomUUID(),
        title: taskData.title,
        description: taskData.description,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        completed: false,
      };
      updatedTasks = [...tasks, newTask];
    }

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  }

  // Called by TaskItem's Edit button — puts the task into the form
  function handleEdit(task) {
    setEditingTask(task);
  }

  function handleCancelEdit() {
    setEditingTask(null);
  }

  // Called by TaskItem's Delete button — removes the task after confirmation
  function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this task?');

    if (!confirmed) {
      return;
    }

    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);

    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  }

  // Called by TaskItem's Complete/Incomplete button — toggles completed flag
  function handleToggleComplete(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  }

  const filteredTasks =
    filter === 'active'
      ? tasks.filter((task) => !task.completed)
      : filter === 'completed'
        ? tasks.filter((task) => task.completed)
        : tasks;

  const emptyMessage = FILTER_EMPTY_MESSAGES[filter];

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p>A simple task manager that stores data in your browser.</p>

      {/* Form receives save/cancel callbacks and the task being edited */}
      <TaskForm
        onSubmit={handleSave}
        editingTask={editingTask}
        onCancel={handleCancelEdit}
      />

      <div className="tasks-header">
        <h2>Tasks</h2>
        <div className="filter-box" role="group" aria-label="Filter tasks by status">
          <p className="filter-label">Filter by...</p>
          <div className="task-filters">
            <button
              type="button"
              className={filter === 'all' ? 'filter-button selected' : 'filter-button'}
              title="All"
              aria-label="All"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              <SheepIcon color="#666" />
              <span className="filter-button-label">All</span>
            </button>
            <button
              type="button"
              className={filter === 'active' ? 'filter-button selected' : 'filter-button'}
              title="Incomplete"
              aria-label="Incomplete"
              aria-pressed={filter === 'active'}
              onClick={() => setFilter('active')}
            >
              <SheepIcon color="#c0392b" />
              <span className="filter-button-label">Incomplete</span>
            </button>
            <button
              type="button"
              className={filter === 'completed' ? 'filter-button selected' : 'filter-button'}
              title="Complete"
              aria-label="Complete"
              aria-pressed={filter === 'completed'}
              onClick={() => setFilter('completed')}
            >
              <SheepIcon color="#2a7a3a" />
              <span className="filter-button-label">Complete</span>
            </button>
          </div>
        </div>
      </div>

      {/* List receives the filtered tasks and action callbacks */}
      <TaskList
        tasks={filteredTasks}
        emptyMessage={emptyMessage}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  );
}

export default App;
