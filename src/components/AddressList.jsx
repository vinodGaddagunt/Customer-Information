import React from 'react';


export default function AddressList({ addresses, onEdit, onDelete }) {
if (!addresses?.length) return <p className="muted">No addresses yet.</p>;
return (
<div className="grid">
{addresses.map(a => (
<div className="card" key={a.id}>
<div className="row"><strong>Address:</strong> {a.address_details}</div>
<div className="row"><strong>City:</strong> {a.city}</div>
<div className="row"><strong>State:</strong> {a.state}</div>
<div className="row"><strong>PIN:</strong> {a.pin_code}</div>
<div className="actions">
<button onClick={() => onEdit(a)}>Edit</button>
<button onClick={() => onDelete(a.id)} className="danger">Delete</button>
</div>
</div>
))}
</div>
);
}