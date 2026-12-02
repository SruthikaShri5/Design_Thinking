import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, DollarSign, Clock, TrendingUp, Sparkles, Filter, Bookmark, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const Jobs = ({ user }) => {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ type: 'all', remote: false, salary: 'all' });
  const [savedJobs, setSavedJobs] = useState([]);
  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    fetchJobs();
    fetchAIRecommendations();
  }, [filters]);

  const fetchJobs = async () => {
    // Mock data - replace with actual API
    const mockJobs = [
      {
        id: 1,
        title: 'Senior Full Stack Engineer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        type: 'Full-time',
        salary: '$150k - $200k',
        remote: true,
        posted: '2 days ago',
        matchScore: 95,
        referrals: 3,
        skills: ['React', 'Node.js', 'AWS'],
        description: 'Build scalable web applications for millions of users'
      },
      {
        id: 2,
        title: 'AI/ML Research Scientist',
        company: 'DataAI Labs',
        location: 'Remote',
        type: 'Full-time',
        salary: '$180k - $250k',
        remote: true,
        posted: '1 week ago',
        matchScore: 88,
        referrals: 2,
        skills: ['Python', 'TensorFlow', 'NLP'],
        description: 'Research and develop cutting-edge AI models'
      },
      {
        id: 3,
        title: 'Product Manager',
        company: 'StartupXYZ',
        location: 'New York, NY',
        type: 'Full-time',
        salary: '$130k - $170k',
        remote: false,
        posted: '3 days ago',
        matchScore: 82,
        referrals: 5,
        skills: ['Product Strategy', 'Agile', 'Analytics'],
        description: 'Lead product vision and execution for B2B SaaS'
      }
    ];
    setJobs(mockJobs);
  };

  const fetchAIRecommendations = async () => {
    setAiRecommendations([
      { skill: 'Cloud Architecture', impact: '+34% match rate' },
      { skill: 'Kubernetes', impact: '+28% opportunities' },
      { skill: 'GraphQL', impact: '+22% salary potential' }
    ]);
  };

  const saveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
      toast.success('Job removed from saved');
    } else {
      setSavedJobs([...savedJobs, jobId]);
      toast.success('Job saved!');
    }
  };

  const applyWithReferral = (job) => {
    toast.success(`Requesting referral from ${job.referrals} alumni...`);
  };

  const getMatchColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 80) return '#3b82f6';
    return '#f59e0b';
  };

  const filteredJobs = jobs.filter(job => {
    if (filters.type !== 'all' && job.type !== filters.type) return false;
    if (filters.remote && !job.remote) return false;
    return true;
  });

  return (
    <div className="jobs-container">
      {/* AI Career Advisor */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="career-advisor"
      >
        <div className="advisor-header">
          <Sparkles className="icon" />
          <h3>AI Career Advisor</h3>
        </div>
        <div className="advisor-content">
          <p className="advisor-message">
            Based on your profile, you're qualified for <strong>127 positions</strong> with an average salary of <strong>$165k</strong>.
          </p>
          <div className="skill-recommendations">
            <p className="rec-label">Boost your opportunities:</p>
            {aiRecommendations.map((rec, idx) => (
              <div key={idx} className="skill-rec">
                <span className="skill-name">{rec.skill}</span>
                <span className="skill-impact">{rec.impact}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="jobs-filters">
        <div className="filter-group">
          <Filter size={18} />
          <select value={filters.type} onChange={(e) => setFilters({...filters, type: e.target.value})}>
            <option value="all">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <label className="filter-checkbox">
          <input 
            type="checkbox" 
            checked={filters.remote}
            onChange={(e) => setFilters({...filters, remote: e.target.checked})}
          />
          Remote Only
        </label>
        <button className="btn-filter-reset" onClick={() => setFilters({ type: 'all', remote: false, salary: 'all' })}>
          Reset Filters
        </button>
      </div>

      {/* Jobs Grid */}
      <div className="jobs-grid">
        <AnimatePresence>
          {filteredJobs.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: idx * 0.1 }}
              className="job-card"
            >
              <div className="job-header">
                <div className="job-company-logo">
                  {job.company.charAt(0)}
                </div>
                <div className="job-title-section">
                  <h3>{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <button 
                  className={`btn-save ${savedJobs.includes(job.id) ? 'saved' : ''}`}
                  onClick={() => saveJob(job.id)}
                >
                  <Bookmark size={18} fill={savedJobs.includes(job.id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="job-meta">
                <span className="meta-item">
                  <MapPin size={16} />
                  {job.location}
                </span>
                <span className="meta-item">
                  <DollarSign size={16} />
                  {job.salary}
                </span>
                <span className="meta-item">
                  <Clock size={16} />
                  {job.posted}
                </span>
                {job.remote && <span className="badge-remote">Remote</span>}
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-skills">
                {job.skills.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>

              <div className="job-footer">
                <div className="match-indicator">
                  <div 
                    className="match-circle"
                    style={{ background: getMatchColor(job.matchScore) }}
                  >
                    {job.matchScore}%
                  </div>
                  <span>AI Match</span>
                </div>

                {job.referrals > 0 && (
                  <div className="referral-badge">
                    <TrendingUp size={16} />
                    {job.referrals} alumni can refer
                  </div>
                )}
              </div>

              <div className="job-actions">
                {job.referrals > 0 ? (
                  <button 
                    className="btn-apply-referral"
                    onClick={() => applyWithReferral(job)}
                  >
                    <Sparkles size={16} />
                    Get Referral
                  </button>
                ) : (
                  <button className="btn-apply">
                    Apply Now
                  </button>
                )}
                <button className="btn-view-details">
                  <ExternalLink size={16} />
                  Details
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredJobs.length === 0 && (
        <div className="empty-state">
          <Briefcase size={48} />
          <h3>No jobs match your filters</h3>
          <p>Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default Jobs;