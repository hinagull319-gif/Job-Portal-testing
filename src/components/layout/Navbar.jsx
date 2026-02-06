import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <Briefcase className="logo-icon" />
                    <span>JobPortal</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links">
                    <Link to="/jobs">Find Jobs</Link>
                    {user ? (
                        <>
                            {user.role === 'admin' ? (
                                <Link to="/admin">Admin Panel</Link>
                            ) : (
                                <Link to="/dashboard">Dashboard</Link>
                            )}
                            <div className="user-profile">
                                <div className="avatar">
                                    <User size={20} />
                                </div>
                                <div className="dropdown-menu">
                                    <button onClick={handleLogout}>
                                        <LogOut size={16} /> Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-btn">Login</Link>
                            <Link to="/register" className="register-btn">Sign Up</Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu animate-fade-in">
                    <Link to="/jobs" onClick={() => setIsOpen(false)}>Find Jobs</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={() => { handleLogout(); setIsOpen(false); }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/register" onClick={() => setIsOpen(false)}>Sign Up</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
