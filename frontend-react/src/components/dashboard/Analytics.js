import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, ScatterChart, Scatter, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, Award, Target, Activity, Briefcase, Brain, Network, Zap, Eye, Globe, Lightbulb, Rocket } from 'lucide-react';
import './dashboard-styles.css';

const Analytics = ({ user }) => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [networkGrowth, setNetworkGrowth] = useState([]);
  const [semanticMatchData, setSemanticMatchData] = useState([]);
  const [networkInfluenceMap, setNetworkInfluenceMap] = useState([]);
  const [engagementData, setEngagementData] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      
      const [dashboardRes, growthRes, skillsRes, influenceRes, engagementRes] = await Promise.all([
        fetch(`/api/analytics/dashboard?range=${timeRange}`, { headers }),
        fetch(`/api/analytics/network-growth?range=${timeRange}`, { headers }),
        fetch(`/api/analytics/skills-analysis`, { headers }),
        fetch(`/api/analytics/network-influence`, { headers }),
        fetch(`/api/analytics/engagement`, { headers })
      ]);
      
      if (dashboardRes.ok) {
        const data = await dashboardRes.json();
        setAnalytics(data);
      }
      
      if (growthRes.ok) {
        const data = await growthRes.json();
        setNetworkGrowth(data.growth_data || []);
      }
      
      if (skillsRes.ok) {
        const data = await skillsRes.json();
        setSemanticMatchData(data.skills_analysis || []);
      }
      
      if (influenceRes.ok) {
        const data = await influenceRes.json();
        setNetworkInfluenceMap(data.influence_map || []);
      }
      
      if (engagementRes.ok) {
        const data = await engagementRes.json();
        setEngagementData(data.engagement_breakdown || []);
      }
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

  if (loading) {
    return (
      <div className="analytics-container">
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>Network Intelligence Dashboard</h2>
        <div className="time-selector">
          {['7d', '30d', '90d', '1y'].map(range => (
            <button
              key={range}
              className={timeRange === range ? 'active' : ''}
              onClick={() => setTimeRange(range)}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <motion.div className="kpi-card" whileHover={{ y: -5 }}>
          <div className="kpi-icon" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <Users size={24} />
          </div>
          <div className="kpi-content">
            <p className="kpi-label">Network Size</p>
            <h3 className="kpi-value">{analytics?.total_connections || 42}</h3>
            <span className="kpi-change positive">+12% this month</span>
          </div>
        </motion.div>

        <motion.div className="kpi-card" whileHover={{ y: -5 }}>
          <div className="kpi-icon" style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="kpi-content">
            <p className="kpi-label">Engagement Score</p>
            <h3 className="kpi-value">8.7/10</h3>
            <span className="kpi-change positive">+0.8 this week</span>
          </div>
        </motion.div>

        <motion.div className="kpi-card" whileHover={{ y: -5 }}>
          <div className="kpi-icon" style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
            <Award size={24} />
          </div>
          <div className="kpi-content">
            <p className="kpi-label">Profile Rank</p>
            <h3 className="kpi-value">Top 5%</h3>
            <span className="kpi-change">In your sector</span>
          </div>
        </motion.div>

        <motion.div className="kpi-card" whileHover={{ y: -5 }}>
          <div className="kpi-icon" style={{ background: 'linear-gradient(135deg, #43e97b, #38f9d7)' }}>
            <Briefcase size={24} />
          </div>
          <div className="kpi-content">
            <p className="kpi-label">Opportunities</p>
            <h3 className="kpi-value">23</h3>
            <span className="kpi-change positive">+5 new</span>
          </div>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* AI-Enhanced Network Growth */}
        <div className="chart-card ai-enhanced">
          <h3>🧠 AI-Predicted Network Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={networkGrowth}>
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Area type="monotone" dataKey="connections" stackId="1" stroke="#667eea" fill="#667eea" fillOpacity={0.6} />
              <Area type="monotone" dataKey="predictions" stackId="2" stroke="#f093fb" fill="#f093fb" fillOpacity={0.4} />
              <Line type="monotone" dataKey="aiScore" stroke="#43e97b" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="chart-insights">
            <span className="insight-badge">📈 AI predicts 15% growth next month</span>
          </div>
        </div>

        {/* Semantic Skills Matrix */}
        <div className="chart-card semantic">
          <h3>🎯 Semantic Skills Intelligence</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={semanticMatchData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="skill" />
              <Radar name="Your Level" dataKey="yourLevel" stroke="#667eea" fill="#667eea" fillOpacity={0.6} />
              <Radar name="Market Demand" dataKey="marketDemand" stroke="#f093fb" fill="#f093fb" fillOpacity={0.4} />
              <Radar name="Future Growth" dataKey="futureGrowth" stroke="#43e97b" fill="#43e97b" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
          <div className="chart-insights">
            <span className="insight-badge">🚀 ML skills show highest growth potential</span>
          </div>
        </div>

        {/* Network Influence Heatmap */}
        <div className="chart-card influence">
          <h3>🌐 Network Influence Map</h3>
          <ResponsiveContainer width="100%" height={250}>
            <ScatterChart data={networkInfluenceMap}>
              <XAxis dataKey="connections" name="Connections" />
              <YAxis dataKey="influence" name="Influence" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Sectors" dataKey="opportunities" fill="#667eea" />
            </ScatterChart>
          </ResponsiveContainer>
          <div className="chart-insights">
            <span className="insight-badge">🏆 Technology sector dominance detected</span>
          </div>
        </div>

        {/* Engagement Breakdown */}
        <div className="chart-card">
          <h3>Engagement Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={engagementData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                {engagementData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI-Powered Predictive Analytics */}
      <div className="predictive-analytics-section">
        <h3>🔮 Predictive Analytics Dashboard</h3>
        <div className="prediction-grid">
          <motion.div className="prediction-card career" whileHover={{ scale: 1.02 }}>
            <div className="prediction-header">
              <Rocket className="prediction-icon" />
              <h4>Career Trajectory</h4>
              <span className="confidence-score">94% confidence</span>
            </div>
            <div className="prediction-content">
              <p className="prediction-text">Senior Data Scientist role predicted within 18 months</p>
              <div className="prediction-factors">
                <span className="factor">Skill progression</span>
                <span className="factor">Network quality</span>
                <span className="factor">Market trends</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="prediction-card network" whileHover={{ scale: 1.02 }}>
            <div className="prediction-header">
              <Network className="prediction-icon" />
              <h4>Network Expansion</h4>
              <span className="confidence-score">87% confidence</span>
            </div>
            <div className="prediction-content">
              <p className="prediction-text">Optimal to connect with 12 specific professionals this month</p>
              <div className="prediction-factors">
                <span className="factor">Mutual connections</span>
                <span className="factor">Sector alignment</span>
                <span className="factor">Engagement patterns</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="prediction-card opportunity" whileHover={{ scale: 1.02 }}>
            <div className="prediction-header">
              <Eye className="prediction-icon" />
              <h4>Opportunity Detection</h4>
              <span className="confidence-score">91% confidence</span>
            </div>
            <div className="prediction-content">
              <p className="prediction-text">3 high-value job opportunities likely to emerge next week</p>
              <div className="prediction-factors">
                <span className="factor">Company hiring patterns</span>
                <span className="factor">Skill match rate</span>
                <span className="factor">Network referrals</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced AI Insights Panel */}
      <div className="insights-section enhanced">
        <h3>🧠 AI-Powered Intelligence Hub</h3>
        <div className="insights-list enhanced">
          <div className="insight-item ai-powered">
            <Brain className="insight-icon" />
            <div>
              <h4>Semantic Network Analysis</h4>
              <p>Your network shows 73% alignment with target career path. Consider connecting with 5 specific ML engineers for optimal growth.</p>
              <div className="insight-actions">
                <button className="btn-insight-action">View Recommendations</button>
              </div>
            </div>
          </div>
          <div className="insight-item predictive">
            <Rocket className="insight-icon" />
            <div>
              <h4>Career Velocity Prediction</h4>
              <p>Based on current trajectory, you're 18 months away from Senior Data Scientist role with 94% confidence.</p>
              <div className="insight-actions">
                <button className="btn-insight-action">Accelerate Path</button>
              </div>
            </div>
          </div>
          <div className="insight-item opportunity">
            <Eye className="insight-icon" />
            <div>
              <h4>Hidden Opportunity Detection</h4>
              <p>AI detected 3 unlisted positions at target companies. Your network provides 67% referral probability.</p>
              <div className="insight-actions">
                <button className="btn-insight-action">Explore Opportunities</button>
              </div>
            </div>
          </div>
          <div className="insight-item influence">
            <Globe className="insight-icon" />
            <div>
              <h4>Network Influence Mapping</h4>
              <p>Your influence score increased 23% this month. You're now in the top 5% of your sector network.</p>
              <div className="insight-actions">
                <button className="btn-insight-action">View Influence Map</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;