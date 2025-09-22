import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import CustomerForm from '../components/CustomerForm';


export default function CustomerFormPage({ mode }) {
const navigate = useNavigate();
const { id } = useParams();
const [initial, setInitial] = useState(null);
const [saving, setSaving] = useState(false);


useEffect(() => {
async function load() {
if (mode === 'edit' && id) {
const { data } = await api.get(`/api/customers/${id}`);
setInitial(data.data);
}
}
load();
}, [mode, id]);


async function handleSubmit(form) {
setSaving(true);
try {
if (mode === 'create') {
await api.post('/api/customers', form);
} else {
await api.put(`/api/customers/${id}`, form);
}
navigate('/customers');
} catch (e) {
alert(e?.response?.data?.message || 'Error');
} finally {
setSaving(false);
}
}


return (
<div className="page">
<h1>{mode === 'create' ? 'New Customer' : 'Edit Customer'}</h1>
<CustomerForm initial={initial} onSubmit={handleSubmit} submitting={saving} />
</div>
);
}
