import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import CustomerList from '../components/CustomerList';
import Pagination from '../components/Pagination';

export default function CustomerListPage() {
    const [customers, setCustomers] = useState([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [q, setQ] = useState('');
    const [city, setCity] = useState('');
    const [sortBy, setSortBy] = useState('created_at');
    const [order, setOrder] = useState('desc');
    const [meta, setMeta] = useState({ total_pages: 1 });

    const navigate = useNavigate();

    // ✅ fetch customers from API
    const fetchCustomers = useCallback(async () => {
        const params = { page, limit, q, city, sort_by: sortBy, order };
        const { data } = await api.get('/api/customers', { params });
        setCustomers(data.data);
        setMeta(data.meta);
    }, [page, limit, q, city, sortBy, order]);

    // ✅ fetch whenever filters or page changes
    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    async function handleDelete(id) {
        if (!window.confirm('Delete this customer?')) return;
        await api.delete(`/api/customers/${id}`);
        fetchCustomers();
    }

    return (
        <div className="page">
            <h1>Customers</h1>
            <div className="filters">
                <input placeholder="Search name/phone" value={q} onChange={e => setQ(e.target.value)} />
                <input placeholder="Filter by city" value={city} onChange={e => setCity(e.target.value)} />
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    <option value="created_at">Newest</option>
                    <option value="first_name">First Name</option>
                    <option value="last_name">Last Name</option>
                    <option value="phone_number">Phone</option>
                </select>
                <select value={order} onChange={e => setOrder(e.target.value)}>
                    <option value="desc">Desc</option>
                    <option value="asc">Asc</option>
                </select>
            </div>

            <CustomerList customers={customers} onDelete={handleDelete} />

            {/* ✅ Pagination works now */}
            <Pagination 
                page={page} 
                totalPages={meta.total_pages} 
                onChange={(p) => {
                    if (p >= 1 && p <= meta.total_pages) setPage(p);
                }} 
            />

            <div className="row mt">
                <button onClick={() => navigate('/customers/new')} className="btn">
                    + New Customer
                </button>
            </div>
        </div>
    );
}
