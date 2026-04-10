import React from 'react';
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <h1>AI Task Manager</h1>
            <div>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/login">Login</Link>
            </div>
        </>
    )
}