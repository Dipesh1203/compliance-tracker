'use client';

import { useState, useEffect } from 'react';
import ClientPanel from '@/components/ClientPanel';
import TasksPanel from '@/components/TasksPanel';
import TaskForm from '@/components/TaskForm';

export default function Home() {
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    if (selectedClientId) {
      loadTasks();
    }
  }, [selectedClientId]);

  async function loadClients() {
    try {
      setLoading(true);
      const response = await fetch('/api/clients');
      if (!response.ok) throw new Error('Failed to load clients');
      const data = await response.json();
      setClients(data);
      if (data.length > 0 && !selectedClientId) {
        setSelectedClientId(data[0].id);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadTasks() {
    if (!selectedClientId) return;
    try {
      const response = await fetch(`/api/clients/${selectedClientId}/tasks`);
      if (!response.ok) throw new Error('Failed to load tasks');
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSelectClient(clientId) {
    setSelectedClientId(clientId);
  }

  async function handleTaskAdded() {
    await loadTasks();
  }

  if (error) {
    return <div style={{ padding: '2rem' }}>Error: {error}</div>;
  }

  return (
    <main className="layout">
      <ClientPanel
        clients={clients}
        selectedClientId={selectedClientId}
        onSelectClient={handleSelectClient}
      />
      <TasksPanel
        selectedClientId={selectedClientId}
        selectedClient={clients.find((c) => c.id === selectedClientId)}
        tasks={tasks}
        onTasksRefresh={loadTasks}
      />
      <TaskForm selectedClientId={selectedClientId} onTaskAdded={handleTaskAdded} />
    </main>
  );
}
