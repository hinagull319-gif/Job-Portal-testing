import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Users, Briefcase, Shield } from 'lucide-react';

const Admin = () => {
    const { user } = useAuth();
    const { jobs } = useJobs();

    if (user?.role !== 'admin') return <div className="container">Access Denied</div>;

    const mockUsers = [
        { id: 1, name: 'Alice Smith', email: 'alice@test.com', role: 'Seeker', joined: 'Oct 2023' },
        { id: 2, name: 'Bob Johnson', email: 'bob@comp.com', role: 'Employer', joined: 'Sep 2023' },
    ];

    return (
        <div className="admin-page container">
            <header className="admin-header">
                <h1><Shield className="icon" /> Admin Panel</h1>
            </header>

            <div className="admin-stats">
                <div className="admin-stat-card">
                    <Users className="icon" />
                    <h3>1,420</h3>
                    <p>Total Users</p>
                </div>
                <div className="admin-stat-card">
                    <Briefcase className="icon" />
                    <h3>{jobs.length}</h3>
                    <p>Active Jobs</p>
                </div>
            </div>

            <section className="admin-section">
                <h2>Users</h2>
                <div className="table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr><th>Name</th><th>Role</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {mockUsers.map(u => (
                                <tr key={u.id}>
                                    <td>{u.name}</td>
                                    <td>{u.role}</td>
                                    <td><button>Suspend</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Admin;
