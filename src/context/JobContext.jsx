import React, { createContext, useState, useContext } from 'react';
import { JOBS_MOCK } from '../constants/mockData';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
    const [jobs, setJobs] = useState(JOBS_MOCK);
    const [applications, setApplications] = useState([]);

    const addJob = (job) => {
        setJobs([{ ...job, id: Date.now().toString(), postedAt: 'Just now' }, ...jobs]);
    };

    const applyToJob = (application) => {
        setApplications([...applications, { ...application, id: Date.now().toString(), status: 'Pending' }]);
    };

    const updateJobStatus = (id, status) => {
        // Logic to update job status in admin/employer dashboard
    };

    return (
        <JobContext.Provider value={{ jobs, applications, addJob, applyToJob, updateJobStatus }}>
            {children}
        </JobContext.Provider>
    );
};

export const useJobs = () => useContext(JobContext);
