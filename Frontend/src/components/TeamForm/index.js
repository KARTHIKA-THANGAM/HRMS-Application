import React, { useState } from 'react';
import './index.css';
import axios from 'axios';

export default function TeamForm({ onSaved }) {
  const [name, setName] = useState('');

  async function save(e) {
    e.preventDefault();
    try {
      await axios.post('/teams', { name }, { headers: { Authorization: 'Bearer '+localStorage.getItem('token') } });
      setName('');
      if (onSaved) onSaved();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <h3>Create Team</h3>
      <div className="form-inline">
        <input placeholder="Team name" value={name} onChange={e=>setName(e.target.value)} />
        <button type="submit">Create</button>
      </div>
    </form>
  );
}
