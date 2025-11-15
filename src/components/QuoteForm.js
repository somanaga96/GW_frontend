import React, { useState } from 'react';

export default function QuoteForm({ onCreate }) {
  const [form, setForm] = useState({
    insuredName: '',
    vehicleRegNo: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: new Date().getFullYear()
  });

  function change(k, v) {
    setForm({ ...form, [k]: v });
  }

  function submit(e) {
    e.preventDefault();
    if (!form.insuredName || !form.vehicleRegNo) {
      return alert('Insured name and vehicle reg no required');
    }
    onCreate(form);
    setForm({ insuredName:'', vehicleRegNo:'', vehicleMake:'', vehicleModel:'', vehicleYear:new Date().getFullYear() });
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Insured name
        <input value={form.insuredName} onChange={e=>change('insuredName', e.target.value)} />
      </label>
      <label>Vehicle reg no
        <input value={form.vehicleRegNo} onChange={e=>change('vehicleRegNo', e.target.value)} />
      </label>
      <label>Vehicle make
        <input value={form.vehicleMake} onChange={e=>change('vehicleMake', e.target.value)} />
      </label>
      <label>Vehicle model
        <input value={form.vehicleModel} onChange={e=>change('vehicleModel', e.target.value)} />
      </label>
      <label>Vehicle year
        <input type="number" value={form.vehicleYear} onChange={e=>change('vehicleYear', parseInt(e.target.value||0))} />
      </label>
      <div>
        <button className="btn primary" type="submit">Create Quote</button>
      </div>
    </form>
  );
}
