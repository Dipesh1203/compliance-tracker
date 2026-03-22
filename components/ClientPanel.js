export default function ClientPanel({ clients, selectedClientId, onSelectClient }) {
  return (
    <section className="panel clients-panel">
      <h1>Clients</h1>
      <p className="subtitle">Select a client to manage compliance tasks.</p>
      <ul className="client-list">
        {clients.map((client) => (
          <li key={client.id} className="client-item">
            <button
              className={selectedClientId === client.id ? 'active' : ''}
              onClick={() => onSelectClient(client.id)}
            >
              {client.company_name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
