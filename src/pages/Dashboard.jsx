import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { PlusCircle, FileText, Briefcase, Settings, CheckCircle, XCircle, Clock } from 'lucide-react';
import Swal from 'sweetalert2';

const Dashboard = () => {
    const { user } = useAuth();
    const { jobs, applications, addJob } = useJobs();
    const [activeTab, setActiveTab] = useState('overview');
    const [showPostJob, setShowPostJob] = useState(false);

    if (!user) return <div className="container">Please login to view dashboard</div>;

    const isEmployer = user.role === 'employer' || user.role === 'admin';
    const myJobs = jobs.filter(j => j.company.toLowerCase().includes(user.name.toLowerCase()));
    const myApplications = applications.filter(app => app.applicantId === user.id);

    const handlePostJob = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const jobData = {
            title: formData.get('title'),
            company: user.name,
            location: formData.get('location'),
            type: formData.get('type'),
            salary: formData.get('salary'),
            category: formData.get('category'),
            description: formData.get('description'),
            requirements: formData.get('requirements').split(','),
            logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
        };
        addJob(jobData);
        setShowPostJob(false);
        Swal.fire('Success', 'Job posted successfully!', 'success');
    };

    return (
        <div className="dashboard-page">
            <div className="dashboard-container container">
                <aside className="dashboard-sidebar">
                    <div className="sidebar-header">
                        <h3>{user.name}</h3>
                        <span className="role-badge">{user.role}</span>
                    </div>
                    <nav className="sidebar-nav">
                        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
                            <Briefcase size={20} /> Overview
                        </button>
                        <button className={activeTab === 'applications' ? 'active' : ''} onClick={() => setActiveTab('applications')}>
                            <FileText size={20} /> {isEmployer ? 'Received' : 'My Applications'}
                        </button>
                        {isEmployer && (
                            <button className={activeTab === 'my-jobs' ? 'active' : ''} onClick={() => setActiveTab('my-jobs')}>
                                <PlusCircle size={20} /> My Posts
                            </button>
                        )}
                        <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
                            <Settings size={20} /> Settings
                        </button>
                    </nav>
                </aside>

                <main className="dashboard-main glass">
                    {activeTab === 'overview' && (
                        <div className="tab-content animate-fade-in">
                            <h1>Dashboard</h1>
                            <div className="stats-grid">
                                <div className="stat-box">
                                    <header><span>{isEmployer ? 'Total Apps' : 'Applied Jobs'}</span></header>
                                    <h2>{isEmployer ? applications.length : myApplications.length}</h2>
                                </div>
                                <div className="stat-box">
                                    <header><span>{isEmployer ? 'Active Posts' : 'Interviews'}</span></header>
                                    <h2>{isEmployer ? myJobs.length : 0}</h2>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div className="tab-content animate-fade-in">
                            <h1>Applications</h1>
                            <div className="table-wrapper">
                                <table className="data-table">
                                    <thead>
                                        <tr><th>Job</th><th>{isEmployer ? 'Applicant' : 'Company'}</th><th>Status</th></tr>
                                    </thead>
                                    <tbody>
                                        {(isEmployer ? applications : myApplications).map(app => (
                                            <tr key={app.id}>
                                                <td>{app.jobTitle}</td>
                                                <td>{isEmployer ? app.applicantName : app.company}</td>
                                                <td><span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'my-jobs' && isEmployer && (
                        <div className="tab-content animate-fade-in">
                            <div className="header-actions">
                                <h1>My Jobs</h1>
                                <button className="post-job-btn btn-primary" onClick={() => setShowPostJob(true)}>Post Job</button>
                            </div>
                            <div className="jobs-list-admin">
                                {myJobs.map(job => (
                                    <div key={job.id} className="job-admin-card glass">
                                        <div className="job-admin-info">
                                            <h3>{job.title}</h3>
                                            <p>{job.location}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {showPostJob && (
                <div className="post-job-modal glass">
                    <div className="modal-content">
                        <header>
                            <h2>Post Job</h2>
                            <button onClick={() => setShowPostJob(false)}><XCircle /></button>
                        </header>
                        <form onSubmit={handlePostJob}>
                            <div className="form-group"><label>Title</label><input name="title" required /></div>
                            <div className="form-group"><label>Location</label><input name="location" required /></div>
                            <button type="submit" className="submit-job-btn btn-primary">Publish</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
