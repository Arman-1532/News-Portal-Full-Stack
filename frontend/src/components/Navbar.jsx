import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? { color: 'var(--primary)' } : {};

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem' }}>
            <nav className="navbar" style={{ borderRadius: 'var(--radius-pill)', maxWidth: '1280px', margin: '0 auto' }}>
                <Link to="/" className="logo">NewsPortal</Link>
                <div className="links">
                    <Link to="/" style={isActive('/')}>Home</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" style={isActive('/dashboard')}>Dashboard</Link>
                            <button onClick={logout} className="logout-btn">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" style={isActive('/login')}>Login</Link>
                            <Link to="/register" style={{ ...isActive('/register'), background: 'var(--gradient-main)', color: 'white', padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-pill)' }}>Register</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
