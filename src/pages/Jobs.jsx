import React, { useState } from 'react';
import { useJobs } from '../context/JobContext';
import { CATEGORIES, JOB_TYPES } from '../constants/mockData';
import { Search, MapPin, Filter, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Jobs = () => {
    const { jobs } = useJobs();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedType, setSelectedType] = useState('All');

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
        const matchesType = selectedType === 'All' || job.type === selectedType;
        return matchesSearch && matchesCategory && matchesType;
    });

    return (
        <div className="jobs-page container">
            <header className="jobs-header">
                <h1>Explore Opportunities</h1>
                <p>Find the perfect role that matches your skills and passion.</p>
            </header>

            <div className="jobs-layout">
                <aside className="filters-sidebar glass">
                    <div className="filter-section">
                        <h3><Filter size={18} /> Filters</h3>
                    </div>

                    <div className="filter-section">
                        <h4>Category</h4>
                        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                            <option value="All">All Categories</option>
                            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div className="filter-section">
                        <h4>Job Type</h4>
                        <div className="radio-group">
                            <label>
                                <input type="radio" name="type" value="All" checked={selectedType === 'All'} onChange={() => setSelectedType('All')} />
                                All Types
                            </label>
                            {JOB_TYPES.map(type => (
                                <label key={type}>
                                    <input type="radio" name="type" value={type} checked={selectedType === type} onChange={() => setSelectedType(type)} />
                                    {type}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                <main className="jobs-list-container">
                    <div className="search-bar glass">
                        <Search size={20} className="icon" />
                        <input
                            type="text"
                            placeholder="Search by title, company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="results-count">
                        Showing {filteredJobs.length} jobs
                    </div>

                    <div className="jobs-list">
                        <AnimatePresence>
                            {filteredJobs.map((job) => (
                                <motion.div
                                    key={job.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Link to={`/jobs/${job.id}`} className="job-card glass">
                                        <div className="job-card-header">
                                            <img src={job.logo} alt={job.company} className="job-logo" />
                                            <div className="job-title-info">
                                                <h3>{job.title}</h3>
                                                <p className="company">{job.company}</p>
                                            </div>
                                            <span className="job-badge">{job.type}</span>
                                        </div>

                                        <div className="job-card-details">
                                            <span><MapPin size={16} /> {job.location}</span>
                                            <span><DollarSign size={16} /> {job.salary}</span>
                                            <span><Clock size={16} /> {job.postedAt}</span>
                                        </div>

                                        <div className="job-card-footer">
                                            <div className="requirements">
                                                {job.requirements.slice(0, 2).map(req => (
                                                    <span key={req} className="req-tag">{req}</span>
                                                ))}
                                            </div>
                                            <span className="apply-btn-link">View Details</span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {filteredJobs.length === 0 && (
                            <div className="no-results">
                                <p>No jobs found matching your criteria.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Jobs;
