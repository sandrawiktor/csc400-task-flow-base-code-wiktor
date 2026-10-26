// Renders the list of tasks. Receives the tasks array from App
// and passes each task down to a TaskItem component.

import TaskItem from './TaskItem.jsx';

function TaskList({
  tasks,
  emptyMessage = 'No tasks yet. Add one above.',
  onEdit,
  onDelete,
  onToggleComplete,
}) {
  // Show a filter-aware message when there are no matching tasks
  if (tasks.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <ul className="task-list">
      {/* Loop over tasks and render one TaskItem per task */}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
