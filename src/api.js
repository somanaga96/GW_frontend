const API_BASE = 'http://localhost:8080';

function authHeaders(token) {
  return token ? { 'Authorization': 'Bearer ' + token } : {};
}

export async function register(username, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { token }
}

// Quotes
export async function createQuote(token, payload) {
  const res = await fetch(`${API_BASE}/api/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function listQuotes(token) {
  const res = await fetch(`${API_BASE}/api/quotes`, {
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getQuote(token, id) {
  const res = await fetch(`${API_BASE}/api/quotes/${id}`, {
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function acceptQuote(token, id) {
  const res = await fetch(`${API_BASE}/api/quotes/${id}/accept`, {
    method: 'POST',
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

// Policies
export async function listPolicies(token) {
  const res = await fetch(`${API_BASE}/api/policies`, {
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getPolicy(token, id) {
  const res = await fetch(`${API_BASE}/api/policies/${id}`, {
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function reviewPolicy(token, id) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/review`, {
    method: 'POST',
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function purchasePolicy(token, id) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/purchase`, {
    method: 'POST',
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function cancelPolicy(token, id, reason) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/cancel`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify({ reason })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function reinstatePolicy(token, id) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/reinstate`, {
    method: 'POST',
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function amendPolicy(token, id, updates) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/amend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify(updates)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function renewPolicy(token, id) {
  const res = await fetch(`${API_BASE}/api/policies/${id}/renew`, {
    method: 'POST',
    headers: authHeaders(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}
