import React, { useState } from 'react';
import { Search, MapPin, Briefcase, ChevronRight, Users, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { Link } from 'react-router-dom';

const Home = () => {
    const { jobs } = useJobs();
    const [query, setQuery] = useState('');

    const stats = [
        { label: 'Live Jobs', value: '1,250+', icon: <Briefcase /> },
        { label: 'Companies', value: '450+', icon: <Building /> },
        { label: 'Job Seekers', value: '80,000+', icon: <Users /> },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1>Find Your <span className="text-gradient">Dream Job</span> Today</h1>
                    <p>Connecting the best talent with the world's most innovative companies.</p>

                    <div className="search-box glass">
                        <div className="search-input">
                            <Search size={20} className="icon" />
                            <input
                                type="text"
                                placeholder="Job title or keyword"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>
                        <div className="search-input">
                            <MapPin size={20} className="icon" />
                            <input type="text" placeholder="Location" />
                        </div>
                        <button className="search-btn">Search Jobs</button>
                    </div>

                    <div className="popular-tags">
                        <span>Popular:</span>
                        <Link to="/jobs?q=frontend">Frontend</Link>
                        <Link to="/jobs?q=design">Design</Link>
                        <Link to="/jobs?q=remote">Remote</Link>
                        <Link to="/jobs?q=python">Python</Link>
                    </div>
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="stats">
                <div className="stats-container">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-icon">{stat.icon}</div>
                            <div className="stat-info">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Jobs */}
            <section className="featured-jobs container">
                <div className="section-header">
                    <h2>Featured Job Opportunities</h2>
                    <Link to="/jobs" className="view-all">View All Jobs <ChevronRight size={16} /></Link>
                </div>

                <div className="jobs-grid">
                    {jobs.slice(0, 3).map((job) => (
                        <motion.div
                            key={job.id}
                            className="job-card-mini glass"
                            whileHover={{ scale: 1.02 }}
                        >
                            <img src={job.logo} alt={job.company} className="company-logo" />
                            <div className="job-info">
                                <h3>{job.title}</h3>
                                <p className="company-name">{job.company}</p>
                                <div className="job-tags">
                                    <span>{job.type}</span>
                                    <span>{job.location}</span>
                                </div>
                            </div>
                            <Link to={`/jobs/${job.id}`} className="apply-btn-mini">Details</Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
