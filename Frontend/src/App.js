import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar/index.js';
import Login from './components/Login/index.js';
import Dashboard from './components/Dashboard/index.js';
import Employees from './components/Employees/index.js';
import Teams from './components/Teams/index.js';
import Assignments from './components/Assignments/index.js';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  const handleLogin = (userObj, tokenStr) => {
    setToken(tokenStr);
    setUser(userObj);
    localStorage.setItem('token', tokenStr);
    localStorage.setItem('user', JSON.stringify(userObj));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (!token) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees token={token} />} />
          <Route path="/teams" element={<Teams token={token} />} />
          <Route path="/assignments" element={<Assignments token={token} />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
