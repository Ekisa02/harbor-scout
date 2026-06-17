'use client';
import React, { useState } from 'react';
export default function ScopeForm() {
  const [allowlist, setAllowlist] = useState('127.0.0.1');
  const [ports, setPorts] = useState('22,80,443');
  const [authStmt, setAuthStmt] = useState('');
  const [authSigner, setAuthSigner] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const startScan = async () => {
    setLoading(true); setMsg('');
    try {
      const res = await fetch('/api/scan/start', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          allowlist: allowlist.split(/\s|,/).map(s => s.trim()).filter(Boolean),
          ports: ports.split(/\s|,/).map(s => Number(s.trim())).filter(Boolean),
          authorization: { signer: authSigner, statement: authStmt }
        })
      });
      const data = await res.json();
      if (data.ok) setMsg(`Scan started. Report ID: ${data.id}`);
      else setMsg(`Error: ${data.error}`);
    } catch (e: any) {
      setMsg(`Error: ${e.message}`);
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h2>New Scan</h2>
      <label>Allowlist (IPs/domains, comma or space separated)
        <textarea rows={3} value={allowlist} onChange={e => setAllowlist(e.target.value)} />
      </label>
      <label>Ports (comma separated)
        <input value={ports} onChange={e => setPorts(e.target.value)} />
      </label>
      <details>
        <summary>Authorization (required for live scans)</summary>
        <label>Signer
          <input value={authSigner} onChange={e => setAuthSigner(e.target.value)} />
        </label>
        <label>Statement
          <textarea rows={3} value={authStmt} onChange={e => setAuthStmt(e.target.value)} />
        </label>
      </details>
      <button onClick={startScan} disabled={loading}>{loading ? 'Starting…' : 'Start Scan'}</button>
      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
    </div>
  );
}
