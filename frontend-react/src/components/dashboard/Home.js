import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Users, Zap, Target, MessageCircle, Sparkles, Calendar, Briefcase, Brain, Network, Lightbulb, Rocket, Eye, Globe } from 'lucide-react';
import './dashboard-styles.css';

const Home = ({ user }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    connections: 0,
    matches: 0,
    jobReferrals: 0,
    profileScore: 0
  });
  const [activities, setActivities] = useState([]);
  const [aiInsights, setAiInsights] = useState([]);
  const [semanticInsights, setSemanticInsights] = useState([]);
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    networkVelocity: 0,
    engagementScore: 0,
    opportunityIndex: 0,
    influenceRank: 'Loading...'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Set mock data immediately
      setStats({
        connections: 24,
        matches: 12,
        jobReferrals: 5,
        profileScore: 87
      });
      
      setActivities([
        { id: 1, type: 'match', text: 'New AI match: Sarah Chen (95% compatibility)', time: '2 hours ago' },
        { id: 2, type: 'connection', text: 'John Smith accepted your connection', time: '5 hours ago' },
        { id: 3, type: 'job', text: 'New job match: Senior Engineer at Google', time: '1 day ago' },
        { id: 4, type: 'event', text: 'Tech Networking Mixer starts in 2 days', time: '2 days ago' }
      ]);
      
      setAiInsights([
        { title: 'Network Growth', value: '+18%', description: 'Your network is growing faster than 85% of users', trend: 'up' },
        { title: 'Profile Views', value: '142', description: 'People viewed your profile this week', trend: 'up' },
        { title: 'Match Quality', value: '92%', description: 'Average compatibility with your matches', trend: 'neutral' }
      ]);
      
      setSemanticInsights([
        { type: 'career_trajectory', confidence: 94, prediction: 'Based on your skills and network, you\'re on track for a senior role within 18 months' },
        { type: 'skill_gap', confidence: 88, recommendation: 'Learning AWS and Kubernetes would increase your job matches by 35%' },
        { type: 'network_opportunity', confidence: 91, insight: 'Connect with 3 more senior engineers to unlock mentorship opportunities' }
      ]);
      
      setRealTimeMetrics({
        networkVelocity: 2.4,
        engagementScore: 8.7,
        opportunityIndex: 15,
        influenceRank: '#127'
      });
      
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setLoading(false);
    }
  };

  const quickActions = [
    { label: 'Find New Matches', icon: Sparkles, color: '#667eea', action: '/dashboard/matches' },
    { label: 'Browse Jobs', icon: Briefcase, color: '#f093fb', action: '/dashboard/jobs' },
    { label: 'Join Events', icon: Calendar, color: '#43e97b', action: '/dashboard/events' },
    { label: 'View Analytics', icon: TrendingUp, color: '#4facfe', action: '/dashboard/analytics' }
  ];

  const handleQuickAction = (path) => {
    navigate(path);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'match': return Sparkles;
      case 'connection': return Users;
      case 'job': return Briefcase;
      case 'event': return Calendar;
      default: return TrendingUp;
    }
  };

  const getSemanticIcon = (type) => {
    switch (type) {
      case 'career_trajectory': return Rocket;
      case 'skill_gap': return Brain;
      case 'network_opportunity': return Network;
      default: return Target;
    }
  };

  if (loading) {
    return (
      <div className="home-dashboard">
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-dashboard">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="welcome-banner"
      >
        <div className="welcome-content">
          <h2>Welcome back, {user?.full_name?.split(' ')[0]}! 👋</h2>
          <p>Here's what's happening in your network today</p>
        </div>
        <div className="welcome-streak">
          <div className="streak-badge">
            <Zap size={24} />
            <div>
              <h4>7 Day Streak</h4>
              <p>Keep it up!</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="stats-grid-home">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card-home primary"
        >
          <div className="stat-icon-home">
            <Users size={28} />
          </div>
          <div className="stat-details">
            <h3>{stats.connections}</h3>
            <p>Connections</p>
            <span className="stat-change positive">+5 this week</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card-home secondary"
        >
          <div className="stat-icon-home">
            <Sparkles size={28} />
          </div>
          <div className="stat-details">
            <h3>{stats.matches}</h3>
            <p>AI Matches</p>
            <span className="stat-change positive">+3 new</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card-home accent"
        >
          <div className="stat-icon-home">
            <Briefcase size={28} />
          </div>
          <div className="stat-details">
            <h3>{stats.jobReferrals}</h3>
            <p>Job Referrals</p>
            <span className="stat-change positive">+2 pending</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card-home success"
        >
          <div className="stat-icon-home">
            <Target size={28} />
          </div>
          <div className="stat-details">
            <h3>{stats.profileScore}%</h3>
            <p>Profile Score</p>
            <span className="stat-change">Top 5%</span>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="home-content-grid">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="activity-panel"
        >
          <div className="panel-header">
            <h3>Recent Activity</h3>
            <button className="btn-view-all" onClick={() => navigate('/dashboard/network')}>View All</button>
          </div>
          <div className="activity-list">
            {activities.map((activity, index) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="activity-item"
                >
                  <div className="activity-icon">
                    <Icon size={18} />
                  </div>
                  <div className="activity-content">
                    <p className="activity-text">{activity.text}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="quick-actions-panel"
        >
          <div className="panel-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="actions-grid">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="action-button"
                  style={{ background: `linear-gradient(135deg, ${action.color}, ${action.color}dd)` }}
                  onClick={() => handleQuickAction(action.action)}
                >
                  <Icon size={24} />
                  <span>{action.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="insights-panel-home"
        >
          <div className="panel-header">
            <h3>AI Insights</h3>
            <Sparkles size={20} className="sparkle-icon" />
          </div>
          <div className="insights-grid-home">
            {aiInsights.map((insight, index) => (
              <div key={index} className="insight-card-home">
                <div className="insight-header-home">
                  <h4>{insight.title}</h4>
                  <span className={`trend-badge ${insight.trend}`}>
                    {insight.trend === 'up' ? '↑' : insight.trend === 'down' ? '↓' : '→'}
                  </span>
                </div>
                <h3 className="insight-value">{insight.value}</h3>
                <p className="insight-description">{insight.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Semantic AI Intelligence */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="semantic-intelligence-panel"
        >
          <div className="panel-header">
            <h3>🧠 Semantic Intelligence</h3>
            <Brain size={20} className="brain-icon" />
          </div>
          <div className="semantic-grid">
            {semanticInsights.map((insight, index) => {
              const Icon = getSemanticIcon(insight.type);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="semantic-card"
                >
                  <div className="semantic-header">
                    <Icon size={24} className="semantic-icon" />
                    <div className="confidence-badge">
                      {insight.confidence}% confidence
                    </div>
                  </div>
                  <div className="semantic-content">
                    {insight.prediction && (
                      <p className="prediction-text">{insight.prediction}</p>
                    )}
                    {insight.recommendation && (
                      <p className="recommendation-text">{insight.recommendation}</p>
                    )}
                    {insight.insight && (
                      <p className="insight-text">{insight.insight}</p>
                    )}
                  </div>
                  <div className="semantic-action">
                    <button className="btn-explore" onClick={() => {
                      if (insight.type === 'career_trajectory') navigate('/dashboard/career');
                      else if (insight.type === 'skill_gap') navigate('/dashboard/career');
                      else if (insight.type === 'network_opportunity') navigate('/dashboard/matches');
                    }}>Explore</button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Real-time Network Pulse */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="network-pulse-panel"
        >
          <div className="panel-header">
            <h3>🌐 Network Pulse</h3>
            <div className="pulse-indicator">
              <div className="pulse-dot"></div>
              <span>Live</span>
            </div>
          </div>
          <div className="pulse-metrics">
            <div className="pulse-metric">
              <div className="metric-icon velocity">
                <TrendingUp size={20} />
              </div>
              <div className="metric-data">
                <h4>{realTimeMetrics.networkVelocity}</h4>
                <p>Network Velocity</p>
                <span className="metric-unit">connections/day</span>
              </div>
            </div>
            <div className="pulse-metric">
              <div className="metric-icon engagement">
                <Zap size={20} />
              </div>
              <div className="metric-data">
                <h4>{realTimeMetrics.engagementScore}</h4>
                <p>Engagement Score</p>
                <span className="metric-unit">out of 10</span>
              </div>
            </div>
            <div className="pulse-metric">
              <div className="metric-icon opportunity">
                <Eye size={20} />
              </div>
              <div className="metric-data">
                <h4>{realTimeMetrics.opportunityIndex}</h4>
                <p>Opportunity Index</p>
                <span className="metric-unit">active leads</span>
              </div>
            </div>
            <div className="pulse-metric">
              <div className="metric-icon influence">
                <Target size={20} />
              </div>
              <div className="metric-data">
                <h4>{realTimeMetrics.influenceRank}</h4>
                <p>Influence Rank</p>
                <span className="metric-unit">in sector</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;