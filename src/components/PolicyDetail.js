import React, { useState } from 'react';
import {
  reviewPolicy,
  purchasePolicy,
  cancelPolicy,
  reinstatePolicy,
  amendPolicy,
  renewPolicy
} from '../api';

import PaymentScreen from "./PaymentScreen";

export default function PolicyDetail({ policy, token, onUpdated }) {

  const [note, setNote] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  const [amend, setAmend] = useState({
    vehicleRegNo: policy.vehicleRegNo,
    vehicleMake: policy.vehicleMake,
    vehicleModel: policy.vehicleModel,
    premium: policy.premium
  });

  const [message, setMessage] = useState(null);

  async function doReview() {
    try {
      await reviewPolicy(token, policy.id);
      setMessage("Submitted for review");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  async function doPurchase() {
    try {
      await purchasePolicy(token, policy.id);
      setMessage("Purchased");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  async function doCancel() {
    if (!note) return alert("Please enter a reason");
    try {
      await cancelPolicy(token, policy.id, note);
      setMessage("Cancelled");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  async function doReinstate() {
    try {
      await reinstatePolicy(token, policy.id);
      setMessage("Reinstated");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  async function doAmend() {
    try {
      await amendPolicy(token, policy.id, amend);
      setMessage("Amendment applied");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  async function doRenew() {
    try {
      await renewPolicy(token, policy.id);
      setMessage("Renewal created");
      onUpdated();
    } catch (e) { setMessage("Failed: " + e.message); }
  }

  return (
    <div>
      <h3>{policy.policyNumber}</h3>
      <div className="small">Insured: {policy.insuredName}</div>
      <div className="small">Vehicle: {policy.vehicleMake} {policy.vehicleModel} ({policy.vehicleYear})</div>
      <div className="small">Reg: {policy.vehicleRegNo}</div>
      <div className="small">Premium: {policy.premium}</div>
      <div className="small">Status: {policy.status}</div>
      <div className="small">Effective: {policy.effectiveDate} — Expiry: {policy.expiryDate}</div>

      {message && <div className="hint">{message}</div>}

      {!showPayment && (
        <button className="btn primary" onClick={() => setShowPayment(true)}>
          Pay Policy
        </button>
      )}

      {showPayment && (
        <PaymentScreen
          policy={policy}
          token={token}
          onDone={() => {
            setShowPayment(false);
            onUpdated();
          }}
        />
      )}

      <button className="btn" onClick={doReview}>Submit for review</button>
      <button className="btn primary" onClick={doPurchase}>Purchase</button>
      <button className="btn warn" onClick={() => {
        const r = prompt("Cancel reason");
        if (r) { setNote(r); doCancel(); }
      }}>Cancel</button>

      <button className="btn" onClick={doReinstate}>Reinstate</button>
      <button className="btn" onClick={doRenew}>Create Renewal</button>

      <h4>Mid-Term Amendment</h4>

      <label>Reg No<input value={amend.vehicleRegNo} onChange={e=>setAmend({...amend, vehicleRegNo:e.target.value})} /></label>
      <label>Make<input value={amend.vehicleMake} onChange={e=>setAmend({...amend, vehicleMake:e.target.value})} /></label>
      <label>Model<input value={amend.vehicleModel} onChange={e=>setAmend({...amend, vehicleModel:e.target.value})} /></label>
      <label>Premium<input type="number" value={amend.premium} onChange={e=>setAmend({...amend, premium:parseFloat(e.target.value)})} /></label>

      <button className="btn" onClick={doAmend}>Apply Amendment</button>
    </div>
  );
}
