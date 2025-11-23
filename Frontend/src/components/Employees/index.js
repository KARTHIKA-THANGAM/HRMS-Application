import React, { useEffect, useState } from 'react';
import './index.css';
import axios from 'axios';
import EmployeeForm from '../EmployeeForm/index.js';

export default function Employees({ token }) {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);

  const headers = { Authorization: 'Bearer ' + (localStorage.getItem('token') || '') };

  async function load() {
    try {
      const res = await axios.get('/employees', { headers });
      setList(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(()=>{ load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete employee?')) return;
    await axios.delete(`/employees/${id}`, { headers });
    load();
  }

  return (
    <div className="card">
      <h2>Employees</h2>
      <div style={{ display:'flex', gap:16 }}>
        <div style={{ flex: 2 }}>
          <EmployeeForm onSaved={load} editing={editing} setEditing={setEditing} />
        </div>
        <div style={{ flex: 3 }}>
          <table className="table">
            <thead><tr><th>Name</th><th>Role</th><th>Teams</th><th>Actions</th></tr></thead>
            <tbody>
              {list.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.role}</td>
                  <td>{(emp.teams || []).map(t=>t.name).join(', ')}</td>
                  <td>
                    <button onClick={()=>setEditing(emp)}>Edit</button>
                    <button onClick={()=>remove(emp.id)} style={{ marginLeft: 8, background:'#ef4444' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
