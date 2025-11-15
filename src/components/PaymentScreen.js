import React, { useState } from "react";
import { processPayment } from "../paymentApi";

export default function PaymentScreen({ policy, token, onDone }) {

  const [type, setType] = useState("FULL_PAYMENT");
  const [form, setForm] = useState({});

  function setField(k, v) {
    setForm({ ...form, [k]: v });
  }

  async function pay() {
    const req = {
      policyId: policy.id,
      paymentType: type,
      ...form
    };

    try {
      const resp = await processPayment(token, req);
      alert(resp.message);
      onDone();
    } catch (err) {
      alert("Payment failed: " + err.message);
    }
  }

  return (
    <div className="column">
      <h3>Payment for Policy {policy.policyNumber}</h3>

      <label>Select Payment Type</label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="CARD">Card Payment</option>
        <option value="DIRECT_ACCOUNT">Direct Account Payment</option>
        <option value="SMALL_PAYMENT_INSTALLMENT">Small Payment + Installment</option>
        <option value="FULL_INSTALLMENT">Full Installment</option>
        <option value="FULL_PAYMENT">Full Payment</option>
      </select>

      {type === "CARD" && (
        <>
          <label>Card Number</label>
          <input onChange={e => setField("cardNumber", e.target.value)} />

          <label>Card Holder</label>
          <input onChange={e => setField("cardHolder", e.target.value)} />

          <label>Expiry</label>
          <input onChange={e => setField("expiry", e.target.value)} />

          <label>CVV</label>
          <input onChange={e => setField("cvv", e.target.value)} />
        </>
      )}

      {type === "DIRECT_ACCOUNT" && (
        <>
          <label>Bank Account Number</label>
          <input onChange={e => setField("bankAccountNumber", e.target.value)} />

          <label>IFSC Code</label>
          <input onChange={e => setField("ifsc", e.target.value)} />
        </>
      )}

      {type === "SMALL_PAYMENT_INSTALLMENT" && (
        <>
          <label>Upfront Amount (min 20%)</label>
          <input
            type="number"
            onChange={e => setField("amountPaid", parseFloat(e.target.value))}
          />
        </>
      )}

      {type === "FULL_INSTALLMENT" && (
        <>
          <label>Installment Amount</label>
          <input
            type="number"
            onChange={e => setField("installmentAmount", parseFloat(e.target.value))}
          />
        </>
      )}

      {type === "FULL_PAYMENT" && (
        <p className="small">Amount Payable: {policy.premium}</p>
      )}

      <button className="btn primary" onClick={pay}>
        Pay Now
      </button>
    </div>
  );
}
