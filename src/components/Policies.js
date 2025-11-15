import React, { useEffect, useState } from 'react';
import { listPolicies, getPolicy } from '../api';
import PolicyDetail from './PolicyDetail';

export default function Policies({ token }) {
  const [policies, setPolicies] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState(null);

  async function reload() {
    try {
      const ps = await listPolicies(token);
      setPolicies(ps);
    } catch (e) {
      setMessage('Failed to load policies: ' + e.message);
    }
  }

  useEffect(() => { reload(); }, []);

  return (
    <div style={{ display:'flex', gap:20, width:'100%' }}>
      <div className="column left">
        <h3>Policies</h3>
        <button className="btn" onClick={reload}>Refresh</button>
        {message && <div className="hint">{message}</div>}
        <div style={{ marginTop:12 }}>
          {policies.map(p => (
            <div key={p.id} className="item">
              <div>
                <div><b>{p.policyNumber || '—'}</b></div>
                <div className="small">{p.insuredName} • {p.vehicleMake} {p.vehicleModel}</div>
                <div className="small">Status: {p.status}</div>
              </div>
              <div>
                <button className="btn" onClick={async ()=>{
                  const data = await getPolicy(token, p.id);
                  setSelected(data);
                }}>View</button>
              </div>
            </div>
          ))}
          {policies.length === 0 && <div className="small hint">No policies yet</div>}
        </div>
      </div>

      <div className="column right">
        {selected ? (
          <PolicyDetail policy={selected} token={token} onUpdated={()=>{ setSelected(null); reload(); }} />
        ) : (
          <div>
            <h3>Policy Detail</h3>
            <div className="hint">Select a policy to view details and available lifecycle operations</div>
          </div>
        )}
      </div>
    </div>
  );
}
