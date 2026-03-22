'use client';

import { useState } from 'react';

export default function TaskCard({ task, isOverdue, onStatusUpdate }) {
  const [updating, setUpdating] = useState(false);

  async function handleStatusUpdate() {
    const nextStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    setUpdating(true);
    try {
      const response = await fetch(`/api/tasks/${task.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) throw new Error('Failed to update task');
      onStatusUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  }

  const dueDate = new Date(task.due_date).toLocaleDateString();

  return (
    <li className={`task-card ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-top">
        <strong>{task.title}</strong>
        <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
      </div>
      <p>{task.description || 'No description'}</p>
      <p className="task-meta">
        Category: {task.category} | Priority: {task.priority} | Due: {dueDate}
        {isOverdue && ' | OVERDUE'}
      </p>
      <button
        className="update-status-btn"
        onClick={handleStatusUpdate}
        disabled={updating}
      >
        Mark as {task.status === 'Pending' ? 'Completed' : 'Pending'}
      </button>
    </li>
  );
}
