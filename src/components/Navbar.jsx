import React from 'react';
import { Link, NavLink } from 'react-router-dom';


export default function Navbar() {
return (
<nav className="nav">
<Link className="brand" to="/customers">Qwipo CM</Link>
<div className="links">
<NavLink to="/customers">Customers</NavLink>
<NavLink to="/customers/new" className="btn">+ New Customer</NavLink>
</div>
</nav>
);
}