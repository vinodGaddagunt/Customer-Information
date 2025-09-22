import React, { useState, useEffect } from 'react';


export default function CustomerForm({ initial = null, onSubmit, submitting }) {
const [form, setForm] = useState({ first_name: '', last_name: '', phone_number: '' });
const [errors, setErrors] = useState({});


useEffect(() => {
if (initial) setForm({
first_name: initial.first_name || '',
last_name: initial.last_name || '',
phone_number: initial.phone_number || ''
});
}, [initial]);


function validateLocal(f) {
const e = {};
if (!f.first_name.trim()) e.first_name = 'First name required';
if (!f.last_name.trim()) e.last_name = 'Last name required';
if (!/^\+?[0-9\-\s]{7,20}$/.test(f.phone_number)) e.phone_number = 'Invalid phone';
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
<form className="card" onSubmit={submit}>
<div className="field">
<label>First Name</label>
<input name="first_name" value={form.first_name} onChange={handleChange} />
{errors.first_name && <small className="error">{errors.first_name}</small>}
</div>
<div className="field">
<label>Last Name</label>
<input name="last_name" value={form.last_name} onChange={handleChange} />
{errors.last_name && <small className="error">{errors.last_name}</small>}
</div>
<div className="field">
<label>Phone Number</label>
<input name="phone_number" value={form.phone_number} onChange={handleChange} />
{errors.phone_number && <small className="error">{errors.phone_number}</small>}
</div>
<button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save'}</button>
</form>
);
}