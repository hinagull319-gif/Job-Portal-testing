import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Mail, Lock, User, ShieldCheck } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'seeker' });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        register(formData);
        navigate('/');
    };

    return (
        <div className="auth-page container">
            <div className="auth-card glass">
                <div className="auth-header">
                    <Briefcase size={40} className="logo" />
                    <h1>Create Account</h1>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label><User size={16} /> Full Name</label>
                        <input type="text" placeholder="John Doe" onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label><Mail size={16} /> Email</label>
                        <input type="email" placeholder="name@company.com" onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" placeholder="••••••••" onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label><ShieldCheck size={16} /> Role</label>
                        <div className="role-selector">
                            <button type="button" className={formData.role === 'seeker' ? 'active' : ''} onClick={() => setFormData({ ...formData, role: 'seeker' })}>Seeker</button>
                            <button type="button" className={formData.role === 'employer' ? 'active' : ''} onClick={() => setFormData({ ...formData, role: 'employer' })}>Employer</button>
                        </div>
                    </div>
                    <button type="submit" className="auth-btn btn-primary">Sign Up</button>
                </form>

                <div className="auth-footer">
                    <p>Already have an account? <Link to="/login">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
