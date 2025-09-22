import React, { useState, useEffect } from 'react';


export default function AddressForm({ initial = null, onSubmit, submitting }) {
const [form, setForm] = useState({ address_details: '', city: '', state: '', pin_code: '' });
const [errors, setErrors] = useState({});


useEffect(() => {
if (initial) setForm(initial);
}, [initial]);


function validateLocal(f) {
const e = {};
if (!f.address_details.trim()) e.address_details = 'Address required';
if (!f.city.trim()) e.city = 'City required';
if (!f.state.trim()) e.state = 'State required';
if (!/^\d{4,10}$/.test(f.pin_code)) e.pin_code = 'Invalid pin';
setErrors(e);
return Object.keys(e).length === 0;
}


function handleChange(e) {
const { name, value } = e.target;
setForm(prev => ({ ...prev, [name]: value }));
}


function submit(e) {
e.preventDefault();
if (!validateLocal(form)) return;
onSubmit(form);
}


return (
<form className="card inline" onSubmit={submit}>
<input name="address_details" placeholder="Address" value={form.address_details} onChange={handleChange} />
<input name="city" placeholder="City" value={form.city} onChange={handleChange} />
<input name="state" placeholder="State" value={form.state} onChange={handleChange} />
<input name="pin_code" placeholder="PIN" value={form.pin_code} onChange={handleChange} />
<button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Add/Update'}</button>
{Object.values(errors).length > 0 && (
<div className="error-inline">{Object.values(errors).join(' • ')}</div>
)}
</form>
);
}