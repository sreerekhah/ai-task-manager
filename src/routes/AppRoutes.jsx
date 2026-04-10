import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Login from '../pages/login';
import Dashboard from '../pages/dashboard';
import Navbar from '../components/Navbar';

const AppRoutes = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<Navigate replace to="/login" />} />
            </Routes>
        </>
    );
};

export default AppRoutes;