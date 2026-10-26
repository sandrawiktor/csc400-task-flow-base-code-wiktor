// Form for adding a new task or editing an existing one.
// Flow: user fills fields → clicks submit → handleSubmit validates
// → calls onSubmit (handleSave in App) → App updates state and saves.

import { useState, useEffect } from 'react';

function TaskForm({ onSubmit, editingTask, onCancel }) {
  // Local form state — temporary values while the user is typing
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  // When editingTask changes (user clicked Edit), pre-fill the form.
  // When editingTask is cleared (save or cancel), reset the form.
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDueDate(editingTask.dueDate);
      setPriority(editingTask.priority);
      setError('');
    } else {
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setError('');
    }
  }, [editingTask]);

  // Fired when the user clicks "Add Task" or "Update Task"
  function handleSubmit(event) {
    event.preventDefault(); // Stop the browser from reloading the page

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Title is required.');
      return;
    }

    // Send form data up to App's handleSave function
    onSubmit({
      title: trimmedTitle,
      description: description.trim(),
      dueDate,
      priority,
    });

    // Clear the form after a successful submit
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
    setError('');
  }

  function handleCancel() {
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
    setError('');
    onCancel(); // Tell App to stop editing
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Edit Task' : 'Add Task'}</h2>

      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows="3"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="submit">{editingTask ? 'Update Task' : 'Add Task'}</button>
        {editingTask && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
