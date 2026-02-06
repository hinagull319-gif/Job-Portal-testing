import React from 'react';
import { Briefcase, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-info">
                        <div className="footer-logo">
                            <Briefcase size={24} />
                            <span>JobPortal</span>
                        </div>
                        <p>The world's leading job portal for tech professionals.</p>
                        <div className="social-links">
                            <Github size={20} />
                            <Twitter size={20} />
                            <Linkedin size={20} />
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>For Seekers</h4>
                        <ul>
                            <li><a href="#">Browse Jobs</a></li>
                            <li><a href="#">Job Alerts</a></li>
                            <li><a href="#">Career Advice</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>For Employers</h4>
                        <ul>
                            <li><a href="#">Post a Job</a></li>
                            <li><a href="#">Hiring Solutions</a></li>
                            <li><a href="#">Pricing</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
