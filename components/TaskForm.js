'use client';

import { useState } from 'react';

export default function TaskForm({ selectedClientId, onTaskAdded }) {
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormMessage('');

    if (!selectedClientId) {
      setFormMessage('Select a client before adding tasks.');
      return;
    }

    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/clients/${selectedClientId}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create task');
      }

      e.target.reset();
      e.target.status.value = 'Pending';
      e.target.priority.value = 'Medium';
      setFormMessage('Task added successfully.');
      onTaskAdded();
    } catch (error) {
      setFormMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="panel form-panel">
      <h2>Add Task</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input type="text" name="title" required />
        </label>

        <label>
          Description
          <textarea name="description" rows="3" placeholder="Optional" />
        </label>

        <label>
          Category
          <input type="text" name="category" placeholder="Tax Filing" required />
        </label>

        <label>
          Due Date
          <input type="date" name="due_date" required />
        </label>

        <label>
          Status
          <select name="status" required defaultValue="Pending">
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" required defaultValue="Medium">
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <button type="submit" disabled={isSubmitting}>
          Add Task
        </button>
        <p className="form-message" style={{ color: formMessage.includes('successfully') ? '#17611f' : '#8f2d2d' }}>
          {formMessage}
        </p>
      </form>
    </section>
  );
}
