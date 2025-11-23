import React, { useState } from 'react';
import './index.css';
import axios from 'axios';

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // login | register
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      if (mode === 'register') {
        const res = await axios.post('/auth/register', { orgName, username: email, password });
        const { user, token } = res.data;
        if (onLogin) onLogin(user, token);
      } else {
        const res = await axios.post('/auth/login', { username: email, password });
        const { user, token } = res.data;
        if (onLogin) onLogin(user, token);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="card" style={{ maxWidth: 480, margin: '60px auto' }}>
      <h2 style={{ marginTop: 0 }}>{mode === 'register' ? 'Register Organization' : 'Sign in'}</h2>
      <form onSubmit={submit} className="form-stack">
        {mode === 'register' && (
          <div className="row">
            <input className="col" placeholder="Organization name" value={orgName} onChange={e=>setOrgName(e.target.value)} />
          </div>
        )}
        <div className="row">
          <input className="col" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="row">
          <input className="col" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button type="submit">{mode === 'register' ? 'Register' : 'Login'}</button>
          <button type="button" onClick={() => setMode(mode === 'register' ? 'login' : 'register')} style={{ background: '#fff', color: '#111', border: '1px solid #ddd' }}>
            {mode === 'register' ? 'Switch to Login' : 'Register Org'}
          </button>
        </div>
      </form>
    </div>
  );
}
