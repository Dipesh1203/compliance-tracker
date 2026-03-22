'use client';

import { useState, useMemo } from 'react';
import TaskCard from './TaskCard';

export default function TasksPanel({ selectedClientId, selectedClient, tasks, onTasksRefresh }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = useMemo(() => {
    return Array.from(new Set(tasks.map((task) => task.category))).sort();
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch = statusFilter === 'All' || task.status === statusFilter;
      const categoryMatch = categoryFilter === 'All' || task.category === categoryFilter;
      return statusMatch && categoryMatch;
    });
  }, [tasks, statusFilter, categoryFilter]);

  function isOverdue(task) {
    if (task.status !== 'Pending') {
      return false;
    }
    const dueDate = new Date(task.due_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
  }

  return (
    <section className="panel tasks-panel">
      <div className="tasks-header">
        <div>
          <h2 id="selectedClientTitle">
            {selectedClient ? selectedClient.company_name : 'Select a client'}
          </h2>
          <p className="subtitle" id="selectedClientMeta">
            {selectedClient ? `${selectedClient.country} | ${selectedClient.entity_type}` : 'No client selected'}
          </p>
        </div>
      </div>

      <div className="filters">
        <label>
          Status
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label>
          Category
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <li className="empty">No tasks match the selected filters.</li>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isOverdue={isOverdue(task)}
              onStatusUpdate={onTasksRefresh}
            />
          ))
        )}
      </ul>
    </section>
  );
}
