import React from 'react';
import './index.css';

export default function Dashboard() {
  return (
    <div className="card">
      <h2>Welcome to HRMS</h2>
      <p className="small">Use the menu to manage employees, teams and assignments. All actions are logged.</p>

      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <div className="card" style={{ flex: 1 }}>
          <h3>Employees</h3>
          <p className="small">Create, update, delete employees and view team assignments.</p>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3>Teams</h3>
          <p className="small">Create teams and manage team membership.</p>
        </div>
      </div>
    </div>
  );
}
