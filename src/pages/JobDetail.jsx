import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Upload, Send, ChevronLeft } from 'lucide-react';
import Swal from 'sweetalert2';

const JobDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { jobs, applyToJob } = useJobs();
    const { user } = useAuth();
    const [resume, setResume] = useState(null);

    const job = jobs.find(j => j.id === id);

    if (!job) return <div className="container">Job not found</div>;

    const handleApply = (e) => {
        e.preventDefault();
        if (!user) {
            Swal.fire({
                title: 'Login Required',
                text: 'Please login to apply for this job.',
                icon: 'warning',
                confirmButtonText: 'Go to Login',
                showCancelButton: true,
            }).then((result) => {
                if (result.isConfirmed) navigate('/login');
            });
            return;
        }

        applyToJob({
            jobId: job.id,
            jobTitle: job.title,
            company: job.company,
            applicantId: user.id,
            applicantName: user.name,
            resumeName: resume ? resume.name : 'resume_v1.pdf',
        });

        Swal.fire({
            title: 'Success!',
            text: 'Your application has been submitted successfully.',
            icon: 'success',
            confirmButtonColor: 'var(--primary)',
        }).then(() => navigate('/jobs'));
    };

    return (
        <div className="job-detail-page container">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ChevronLeft size={20} /> Back to Jobs
            </button>

            <div className="job-detail-card glass">
                <div className="detail-header">
                    <img src={job.logo} alt={job.company} className="detail-logo" />
                    <div className="detail-title">
                        <h1>{job.title}</h1>
                        <div className="company-info">
                            <span className="company-name">{job.company}</span>
                            <span className="divider">•</span>
                            <span className="location"><MapPin size={16} /> {job.location}</span>
                        </div>
                    </div>
                    <div className="job-badges">
                        <span className="badge">{job.type}</span>
                        <span className="badge salary">{job.salary}</span>
                    </div>
                </div>

                <div className="detail-content">
                    <div className="main-info">
                        <section>
                            <h3>Description</h3>
                            <p>{job.description}</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        </section>

                        <section>
                            <h3>Requirements</h3>
                            <ul className="requirements-list">
                                {job.requirements.map(req => <li key={req}>{req}</li>)}
                            </ul>
                        </section>
                    </div>

                    <div className="apply-sidebar">
                        <div className="apply-box glass">
                            <h3>Apply Now</h3>
                            <form onSubmit={handleApply}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" defaultValue={user?.name || ''} required />
                                </div>
                                <div className="upload-area">
                                    <input type="file" id="resume-upload" hidden onChange={(e) => setResume(e.target.files[0])} />
                                    <label htmlFor="resume-upload">
                                        <Upload size={24} />
                                        <span>{resume ? resume.name : 'Upload Resume'}</span>
                                    </label>
                                </div>
                                <button type="submit" className="submit-btn">
                                    <Send size={18} /> Submit
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
