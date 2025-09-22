import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import AddressForm from '../components/AddressForm';
import AddressList from '../components/AddressList';


export default function CustomerDetailPage() {
    const { id } = useParams();
    const [customer, setCustomer] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);


    const load = useCallback(async () => {
        const { data } = await api.get(`/api/customers/${id}`);
        setCustomer({
            id: data.data.id,
            first_name: data.data.first_name,
            last_name: data.data.last_name,
            phone_number: data.data.phone_number
        });
        setAddresses(data.data.addresses || []);
    }, [id]);

    useEffect(() => { load(); }, [load]);


    async function addOrUpdateAddress(form) {
    setLoading(true);
    try {
    if (editing) {
    await api.put(`/api/addresses/${editing.id}`, form);
    } else {
    await api.post(`/api/customers/${id}/addresses`, form);
    }
    setEditing(null);
    await load();
    } finally {
    setLoading(false);
    }
    }


    async function removeAddress(addressId) {
    if (!window.confirm('Delete this address?')) return;
    await api.delete(`/api/addresses/${addressId}`);
    await load();
    }


    if (!customer) return <p>Loading...</p>;


    return (
        <div className="page">
        <h1>{customer.first_name} {customer.last_name}</h1>
        <p className="muted">Phone: {customer.phone_number}</p>


        <h2>Addresses</h2>
        <AddressForm initial={editing} onSubmit={addOrUpdateAddress} submitting={loading} />
        <AddressList addresses={addresses} onEdit={setEditing} onDelete={removeAddress} />
        </div>
    );
}
