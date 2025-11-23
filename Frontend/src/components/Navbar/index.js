import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="topbar">
      <div className="brand">
        <Link to="/dashboard" className="brand-link">HRMS</Link>
      </div>
      <nav className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/assignments">Assignments</Link>
      </nav>
      <div className="flex">
        <div className="small">{user?.username || '—'}</div>
        <button onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}
