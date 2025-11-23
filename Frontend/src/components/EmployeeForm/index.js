import React, { useEffect, useState } from 'react';
import './index.css';
import axios from 'axios';

export default function EmployeeForm({ onSaved, editing, setEditing }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  useEffect(()=>{
    if (editing) {
      setName(editing.name || '');
      setRole(editing.role || '');
    } else { setName(''); setRole(''); }
  }, [editing]);

  async function save(e) {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`/employees/${editing.id}`, { name, role }, { headers: { Authorization: 'Bearer '+localStorage.getItem('token') } });
        setEditing(null);
      } else {
        await axios.post('/employees', { name, role }, { headers: { Authorization: 'Bearer '+localStorage.getItem('token') } });
      }
      if (onSaved) onSaved();
      setName(''); setRole('');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <h3>{editing ? 'Edit Employee' : 'Add Employee'}</h3>
      <div className="form-inline">
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Role" value={role} onChange={e=>setRole(e.target.value)} />
        <button type="submit">{editing ? 'Update' : 'Create'}</button>
        {editing && <button type="button" onClick={()=>setEditing(null)} style={{ background:'#fff', color:'#111', border:'1px solid #ccc' }}>Cancel</button>}
      </div>
    </form>
  );
}
