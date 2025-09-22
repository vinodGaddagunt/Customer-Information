import React from 'react';
import { Link } from 'react-router-dom';


export default function CustomerList({ customers, onDelete }) {
return (
<table className="table">
<thead>
<tr>
<th>ID</th>
<th>First Name</th>
<th>Last Name</th>
<th>Phone</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{customers.map(c => (
<tr key={c.id}>
<td>{c.id}</td>
<td>{c.first_name}</td>
<td>{c.last_name}</td>
<td>{c.phone_number}</td>
<td className="actions">
<Link to={`/customers/${c.id}`}>View</Link>
<Link to={`/customers/${c.id}/edit`}>Edit</Link>
<button onClick={() => onDelete(c.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
);
}