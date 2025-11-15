import React, { useEffect, useState } from 'react';
import { listQuotes, createQuote, acceptQuote } from '../api';
import QuoteForm from './QuoteForm';

export default function Quotes({ token }) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState(null);

  async function reload() {
    setLoading(true);
    try {
      const q = await listQuotes(token);
      setQuotes(q);
    } catch (e) {
      setMessage('Failed to load quotes: ' + e.message);
    } finally { setLoading(false); }
  }

  useEffect(() => { reload(); }, []);

  async function handleCreate(payload) {
    try {
      await createQuote(token, payload);
      setMessage('Quote created');
      reload();
    } catch (e) {
      setMessage('Create failed: ' + e.message);
    }
  }

  async function handleAccept(id) {
    if (!window.confirm('Accept quote and create policy?')) return;
    try {
      await acceptQuote(token, id);
      setMessage('Quote accepted — policy created');
      reload();
    } catch (e) {
      setMessage('Accept failed: ' + e.message);
    }
  }

  return (
    <div style={{ display:'flex', gap:20, width:'100%' }}>
      <div className="column left">
        <h3>Quotes</h3>
        <button className="btn" onClick={reload}>Refresh</button>
        {loading && <div className="small">Loading...</div>}
        {message && <div className="hint">{message}</div>}
        <div style={{ marginTop:12 }}>
          {quotes.map(q => (
            <div key={q.id} className="item">
              <div>
                <div><b>{q.quoteNumber || '—'}</b></div>
                <div className="small">{q.insuredName} • {q.vehicleMake} {q.vehicleModel} ({q.vehicleYear})</div>
                <div className="small">Est: {q.premiumEstimate}</div>
              </div>
              <div>
                <button className="btn" onClick={() => { setSelected(q); setEditing(false); }}>View</button>
                <button className="btn primary" onClick={() => handleAccept(q.id)}>Accept</button>
              </div>
            </div>
          ))}
          {quotes.length === 0 && <div className="small hint">No quotes yet</div>}
        </div>
      </div>

      <div className="column right">
        <h3>{selected ? 'Quote detail' : 'Create Quote'}</h3>
        {selected ? (
          <div>
            <div><b>{selected.quoteNumber}</b></div>
            <div className="small">{selected.insuredName}</div>
            <div className="small">Vehicle: {selected.vehicleMake} {selected.vehicleModel} ({selected.vehicleYear})</div>
            <div className="small">Estimate: {selected.premiumEstimate}</div>
            <div style={{ marginTop:10 }}>
              <button className="btn" onClick={() => { setSelected(null); }}>Close</button>
            </div>
          </div>
        ) : (
          <QuoteForm onCreate={handleCreate} />
        )}
      </div>
    </div>
  );
}
