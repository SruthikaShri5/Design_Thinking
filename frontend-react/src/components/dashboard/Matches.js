import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, Target, Brain, Zap, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const Matches = ({ user }) => {
  const [matches, setMatches] = useState([]);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [aiMode, setAiMode] = useState('semantic');

  useEffect(() => {
    fetchMatches();
    fetchInsights();
  }, [aiMode]);

  const fetchMatches = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/matching/suggestions?mode=${aiMode}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMatches(data.matches || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchInsights = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/matching/insights', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setInsights(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const sendConnection = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/connections/request', {
        method: 'POST',
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ target_user_id: userId })
      });
      if (res.ok) {
        toast.success('Connection request sent!');
        setMatches(matches.filter(m => m.user_id !== userId));
      }
    } catch (err) {
      toast.error('Failed to send request');
    }
  };

  const getCompatibilityColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#3b82f6';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const filteredMatches = matches.filter(m => {
    if (filter === 'all') return true;
    if (filter === 'high') return m.compatibility_score >= 80;
    if (filter === 'mentor') return m.reasons?.includes('mentorship');
    if (filter === 'peer') return Math.abs(m.graduation_year - user?.graduation_year) <= 2;
    return true;
  });

  return (
    <div className="matches-container">
      {/* AI Insights Panel */}
      {insights && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="insights-panel"
        >
          <div className="insight-header">
            <Brain className="icon" />
            <h3>AI Career Intelligence</h3>
          </div>
          <div className="insights-grid">
            <div className="insight-card">
              <TrendingUp size={24} />
              <div>
                <p className="label">Career Stage</p>
                <p className="value">{insights.career_stage}</p>
              </div>
            </div>
            <div className="insight-card">
              <Target size={24} />
              <div>
                <p className="label">Network Potential</p>
                <p className="value">{insights.networking_potential}/10</p>
              </div>
            </div>
            <div className="insight-card">
              <Zap size={24} />
              <div>
                <p className="label">Growth Areas</p>
                <p className="value">{insights.skill_gaps?.slice(0, 2).join(', ')}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Control Panel */}
      <div className="control-panel">
        <div className="ai-mode-selector">
          <button 
            className={aiMode === 'semantic' ? 'active' : ''}
            onClick={() => setAiMode('semantic')}
          >
            <Sparkles size={16} /> Semantic AI
          </button>
          <button 
            className={aiMode === 'collaborative' ? 'active' : ''}
            onClick={() => setAiMode('collaborative')}
          >
            <Users size={16} /> Collaborative
          </button>
        </div>
        
        <div className="filter-tabs">
          {['all', 'high', 'mentor', 'peer'].map(f => (
            <button 
              key={f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Matches Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>AI is analyzing your profile...</p>
        </div>
      ) : (
        <div className="matches-grid">
          <AnimatePresence>
            {filteredMatches.map((match, idx) => (
              <motion.div
                key={match.user_id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                className="match-card"
              >
                <div className="match-header">
                  <div className="avatar">
                    {match.full_name?.charAt(0)}
                  </div>
                  <div className="match-info">
                    <h4>{match.full_name}</h4>
                    <p>{match.sector} • Class of {match.graduation_year}</p>
                  </div>
                  <div 
                    className="compatibility-badge"
                    style={{ background: getCompatibilityColor(match.compatibility_score) }}
                  >
                    {match.compatibility_score}%
                  </div>
                </div>

                <div className="match-skills">
                  {match.skills?.slice(0, 4).map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <div className="match-reasons">
                  <p className="reasons-label">Why you should connect:</p>
                  <ul>
                    {match.reasons?.slice(0, 3).map((reason, i) => (
                      <li key={i}>{reason}</li>
                    ))}
                  </ul>
                </div>

                <div className="match-actions">
                  <button 
                    className="btn-connect"
                    onClick={() => sendConnection(match.user_id)}
                  >
                    Connect
                  </button>
                  <button className="btn-view">View Profile</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredMatches.length === 0 && !loading && (
        <div className="empty-state">
          <Sparkles size={48} />
          <h3>No matches found</h3>
          <p>Try adjusting your filters or update your profile</p>
        </div>
      )}
    </div>
  );
};

export default Matches;