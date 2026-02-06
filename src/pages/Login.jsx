import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Mail, Lock } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const role = email.includes('admin') ? 'admin' : email.includes('employer') ? 'employer' : 'seeker';
        login({ email, name: email.split('@')[0], role });
        navigate('/');
    };

    return (
        <div className="auth-page container">
            <div className="auth-card glass">
                <div className="auth-header">
                    <Briefcase size={40} className="logo" />
                    <h1>Welcome Back</h1>
                    <p>Login to access your account</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label><Mail size={16} /> Email Address</label>
                        <input type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="auth-btn btn-primary">Sign In</button>
                </form>

                <div className="auth-hints">
                    <p>Mock Roles: use 'admin@test.com' or 'employer@test.com'</p>
                </div>

                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
