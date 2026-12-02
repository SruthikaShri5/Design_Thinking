import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Target, Lightbulb, Award, BookOpen, Users, ArrowRight, Brain, Zap } from 'lucide-react';
import CareerAdvisorAvatar from './CareerAdvisorAvatar';

const CareerAdvisor = ({ user }) => {
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    generateAdvice();
  }, []);

  const generateAdvice = () => {
    const userSkills = user.skills || [];
    const sector = user.sector || 'technology';
    const role = user.role;
    const yearsExp = new Date().getFullYear() - (user.graduation_year || 2020);

    const careerPaths = {
      student: [
        { title: 'Software Engineer', match: 85, growth: '+15%', salary: '$95K-$130K' },
        { title: 'Data Analyst', match: 78, growth: '+12%', salary: '$70K-$95K' },
        { title: 'Product Manager', match: 72, growth: '+18%', salary: '$110K-$150K' }
      ],
      alumni: [
        { title: 'Senior Engineer', match: 88, growth: '+20%', salary: '$140K-$180K' },
        { title: 'Tech Lead', match: 82, growth: '+22%', salary: '$160K-$200K' },
        { title: 'Engineering Manager', match: 75, growth: '+25%', salary: '$180K-$220K' }
      ]
    };

    const skillGaps = {
      student: ['System Design', 'Cloud Architecture', 'Leadership'],
      alumni: ['Strategic Planning', 'Team Management', 'Executive Communication']
    };

    const recommendations = {
      student: [
        { type: 'course', title: 'AWS Solutions Architect', provider: 'AWS', duration: '3 months' },
        { type: 'certification', title: 'Professional Scrum Master', provider: 'Scrum.org', duration: '1 month' },
        { type: 'project', title: 'Build a Microservices App', provider: 'Self-paced', duration: '2 months' }
      ],
      alumni: [
        { type: 'course', title: 'Executive Leadership', provider: 'Harvard Online', duration: '6 weeks' },
        { type: 'certification', title: 'PMP Certification', provider: 'PMI', duration: '3 months' },
        { type: 'mentorship', title: 'C-Level Mentorship Program', provider: 'RootsReconnect', duration: '6 months' }
      ]
    };

    setAdvice({
      careerStage: role === 'student' ? 'Early Career' : 'Mid-Senior Level',
      yearsExp,
      careerPaths: careerPaths[role] || careerPaths.student,
      skillGaps: skillGaps[role] || skillGaps.student,
      recommendations: recommendations[role] || recommendations.student,
      networkingScore: 8.5,
      marketDemand: 'High',
      salaryGrowth: '+18%'
    });
    setLoading(false);
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Sparkles className="animate-spin" size={32} color="#9929EA" />
        <p style={{ marginTop: '1rem', color: '#87B6BC' }}>Analyzing your career trajectory...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 1400, margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Brain size={24} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>AI Career Advisor</h1>
            <p style={{ color: '#87B6BC', margin: 0 }}>Personalized career guidance powered by AI</p>
          </div>
        </div>

        {/* Career Overview */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(153,41,234,0.15), rgba(255,95,207,0.1))',
          border: '1px solid rgba(153,41,234,0.3)',
          borderRadius: 16, padding: '1.5rem', marginBottom: '2rem'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div>
              <div style={{ color: '#87B6BC', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Career Stage</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>{advice.careerStage}</div>
            </div>
            <div>
              <div style={{ color: '#87B6BC', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Experience</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>{advice.yearsExp} Years</div>
            </div>
            <div>
              <div style={{ color: '#87B6BC', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Market Demand</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#4ADE80' }}>{advice.marketDemand}</div>
            </div>
            <div>
              <div style={{ color: '#87B6BC', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Avg Salary Growth</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#FF5FCF' }}>{advice.salaryGrowth}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(153,41,234,0.2)' }}>
          {['overview', 'paths', 'skills', 'learning'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none', border: 'none', padding: '0.75rem 1.5rem',
                color: activeTab === tab ? '#FF5FCF' : '#87B6BC',
                fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                borderBottom: activeTab === tab ? '2px solid #FF5FCF' : '2px solid transparent',
                transition: 'all 0.3s'
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Career Paths */}
        {activeTab === 'paths' && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Target size={20} color="#9929EA" /> Recommended Career Paths
            </h2>
            {advice.careerPaths.map((path, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
                  borderRadius: 12, padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem'
                }}
              >
                <div style={{
                  width: 60, height: 60, borderRadius: 12,
                  background: `linear-gradient(135deg, rgba(153,41,234,${0.3 - idx * 0.05}), rgba(255,95,207,${0.2 - idx * 0.05}))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 700
                }}>
                  #{idx + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>{path.title}</h3>
                  <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                    <span style={{ color: '#4ADE80' }}>Match: {path.match}%</span>
                    <span style={{ color: '#87B6BC' }}>Growth: {path.growth}</span>
                    <span style={{ color: '#FF5FCF' }}>{path.salary}</span>
                  </div>
                </div>
                <ArrowRight size={20} color="#9929EA" />
              </motion.div>
            ))}
          </div>
        )}

        {/* Skill Gaps */}
        {activeTab === 'skills' && (
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={20} color="#9929EA" /> Skills to Develop
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
              {advice.skillGaps.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  style={{
                    background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
                    borderRadius: 12, padding: '1.5rem', textAlign: 'center'
                  }}
                >
                  <Award size={32} color="#FF5FCF" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{skill}</h3>
                  <p style={{ color: '#87B6BC', fontSize: '0.85rem', marginTop: '0.5rem' }}>High demand in {user.sector}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Recommendations */}
        {activeTab === 'learning' && (
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} color="#9929EA" /> Personalized Learning Path
            </h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {advice.recommendations.map((rec, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  style={{
                    background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
                    borderRadius: 12, padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem'
                  }}
                >
                  <div style={{
                    width: 50, height: 50, borderRadius: 10,
                    background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {rec.type === 'course' && <BookOpen size={24} color="#fff" />}
                    {rec.type === 'certification' && <Award size={24} color="#fff" />}
                    {rec.type === 'project' && <Lightbulb size={24} color="#fff" />}
                    {rec.type === 'mentorship' && <Users size={24} color="#fff" />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', color: '#FF5FCF', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      {rec.type}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>{rec.title}</h3>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: '#87B6BC' }}>
                      <span>{rec.provider}</span>
                      <span>•</span>
                      <span>{rec.duration}</span>
                    </div>
                  </div>
                  <button style={{
                    background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                    border: 'none', color: '#fff', padding: '0.75rem 1.5rem',
                    borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit'
                  }}>
                    Start
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Overview */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div style={{
              background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
              borderRadius: 12, padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <TrendingUp size={20} color="#4ADE80" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Career Momentum</h3>
              </div>
              <p style={{ color: '#87B6BC', lineHeight: 1.6 }}>
                You're on an excellent trajectory! Your skills align well with market demands. Focus on leadership development to accelerate growth.
              </p>
            </div>

            <div style={{
              background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
              borderRadius: 12, padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Users size={20} color="#FF5FCF" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Networking Power</h3>
              </div>
              <p style={{ color: '#87B6BC', lineHeight: 1.6 }}>
                Your network score is {advice.networkingScore}/10. Connect with 5 more senior professionals to unlock premium opportunities.
              </p>
            </div>

            <div style={{
              background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
              borderRadius: 12, padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Lightbulb size={20} color="#F6F09F" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Next Best Action</h3>
              </div>
              <p style={{ color: '#87B6BC', lineHeight: 1.6 }}>
                Complete the AWS Solutions Architect certification to increase your market value by 25% and unlock senior roles.
              </p>
            </div>
          </div>
        )}
      </motion.div>
      <CareerAdvisorAvatar user={user} />
    </div>
  );
};

export default CareerAdvisor;
