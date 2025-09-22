import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import CustomerListPage from './pages/CustomerListPage';
import CustomerDetailPage from './pages/CustomerDetailPage';
import CustomerFormPage from './pages/CustomerFormPage';


export default function App() {
return (
<div className="container">
<Navbar />
<Routes>
<Route path="/" element={<Navigate to="/customers" replace />} />
<Route path="/customers" element={<CustomerListPage />} />
<Route path="/customers/new" element={<CustomerFormPage mode="create" />} />
<Route path="/customers/:id" element={<CustomerDetailPage />} />
<Route path="/customers/:id/edit" element={<CustomerFormPage mode="edit" />} />
</Routes>
</div>
);
}