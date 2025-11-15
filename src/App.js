import React, { useState } from 'react';
import Login from './components/Login';
import Quotes from './components/Quotes';
import Policies from './components/Policies';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('pc_token') || null);
  const [view, setView] = useState('quotes'); // 'quotes' | 'policies'

  function handleLogin(token) {
    setToken(token);
    localStorage.setItem('pc_token', token);
  }

  function handleLogout() {
    setToken(null);
    localStorage.removeItem('pc_token');
  }

  if (!token) return <Login onLogin={handleLogin} />;

  return (
    <div className="container">
      <header className="topbar">
        <h1>PolicyCenter — Motor (Teaching)</h1>
        <div>
          <button onClick={() => setView('quotes')}>Quotes</button>
          <button onClick={() => setView('policies')}>Policies</button>
          <button className="danger" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        {view === 'quotes' ? <Quotes token={token} /> : <Policies token={token} />}
      </main>

      <footer className="footer">Teaching app — simplified motor LOB</footer>
    </div>
  );
}
