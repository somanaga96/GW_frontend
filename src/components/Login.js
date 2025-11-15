import React, { useState } from 'react';
import { login, register } from '../api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState(null);
  const [mode, setMode] = useState('login'); // or 'register'

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        const res = await login(username, password);
        onLogin(res.token);
      } else {
        await register(username, password);
        setMode('login');
        setError('Registered. Please login.');
      }
    } catch (err) {
      setError(err.message || String(err));
    }
  }

  return (
    <div style={{ maxWidth:420, margin:'60px auto' }} className="column">
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form className="form" onSubmit={submit}>
        <label>Username
          <input value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label>Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <div style={{ marginTop:8 }}>
          <button className="btn primary" type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
          <button type="button" className="btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create account' : 'Have an account? Login'}
          </button>
        </div>
      </form>
      <p className="hint">Try admin / admin123 or user / user123 (seeded by backend)</p>
    </div>
  );
}
