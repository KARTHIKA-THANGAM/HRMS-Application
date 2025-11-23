import React, { useEffect, useState } from 'react';
import './index.css';
import axios from 'axios';

export default function Assignments() {
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [assignments, setAssignments] = useState([]);

  const headers = { Authorization: 'Bearer ' + localStorage.getItem('token') };

  async function loadAll(){
    const [eRes, tRes, aRes] = await Promise.all([
      axios.get('/employees', { headers }),
      axios.get('/teams', { headers }),
      axios.get('/assignments', { headers })
    ]);
    setEmployees(eRes.data);
    setTeams(tRes.data);
    setAssignments(aRes.data);
  }

  useEffect(()=>{ loadAll(); }, []);

  async function assign(){
    if(!selectedEmp||!selectedTeam) return alert('choose both');
    await axios.post('/assignments/assign', { employee_id:selectedEmp, team_id:selectedTeam }, { headers });
    loadAll();
  }

  async function unassign(empId, teamId){
    await axios.post('/assignments/unassign', { employee_id: empId, team_id: teamId }, { headers });
    loadAll();
  }

  return (
    <div className="card">
      <h2>Assignments</h2>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="form-inline">
          <select value={selectedEmp} onChange={e=>setSelectedEmp(e.target.value)}>
            <option value="">Select employee</option>
            {employees.map(e=> <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>

          <select value={selectedTeam} onChange={e=>setSelectedTeam(e.target.value)}>
            <option value="">Select team</option>
            {teams.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>

          <button onClick={assign}>Assign</button>
        </div>
      </div>

      <div>
        <h3>Current assignments</h3>
        <table className="table">
          <thead><tr><th>Employee</th><th>Team</th><th>Action</th></tr></thead>
          <tbody>
            {assignments.map((a, idx)=>(
              <tr key={idx}>
                <td>{a[0]}</td>
                <td>{a[1]}</td>
                <td><button onClick={()=>unassign(a[2], a[3])} style={{ background:'#ef4444' }}>Unassign</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
