import React, { useEffect, useState } from 'react';
import './index.css';
import axios from 'axios';
import TeamForm from '../TeamForm/index.js';

export default function Teams() {
  const [list, setList] = useState([]);

  async function load(){ 
    const res = await axios.get('/teams', { headers:{ Authorization:'Bearer '+localStorage.getItem('token') } });
    setList(res.data);
  }

  useEffect(()=>{ load(); }, []);

  async function remove(id){
    if(!confirm('Delete team?')) return;
    await axios.delete(`/teams/${id}`, { headers:{ Authorization:'Bearer '+localStorage.getItem('token') }});
    load();
  }

  return (
    <div className="card">
      <h2>Teams</h2>
      <div style={{ display:'flex', gap:16 }}>
        <div style={{ flex: 1 }}>
          <TeamForm onSaved={load} />
        </div>
        <div style={{ flex: 2 }}>
          <table className="table">
            <thead><tr><th>Team</th><th>Actions</th></tr></thead>
            <tbody>
              {list.map(t=>(
                <tr key={t.id}>
                  <td>{t.name}</td>
                  <td>
                    <button onClick={()=>remove(t.id)} style={{ background:'#ef4444' }}>Delete</button>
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
