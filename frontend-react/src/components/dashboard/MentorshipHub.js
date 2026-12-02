import React, { useState, useEffect } from 'react';
import { Users, Target, TrendingUp, MessageCircle, Calendar, Award, Sparkles } from 'lucide-react';

const MentorshipHub = ({ user }) => {
  const [mentors, setMentors] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [view, setView] = useState('find-mentor');

  useEffect(() => {
    fetchMentorshipData();
  }, []);

  const fetchMentorshipData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/mentorship/matches', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (user.role === 'student') {
          setMentors(data.matches || []);
        } else {
          setMentees(data.matches || []);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const requestMentorship = async (mentorId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/mentorship/request', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ mentor_id: mentorId, message: 'I would like to connect' })
      });
      
      if (res.ok) {
        alert('Mentorship request sent!');
      }
    } catch (err) {
      alert('Failed to send request');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
          <Award size={28} color="#9929EA" /> Mentorship Hub
        </h2>
        <p style={{ color: '#87B6BC', marginTop: '0.5rem' }}>AI-powered mentorship matching for career growth</p>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(153,41,234,0.15), rgba(255,95,207,0.1))',
        border: '1px solid rgba(153,41,234,0.3)',
        borderRadius: 12, padding: '1.5rem', marginBottom: '2rem',
        display: 'flex', alignItems: 'center', gap: '1rem'
      }}>
        <Sparkles size={24} color="#FF5FCF" />
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Revolutionary AI Career Path Matching</h3>
          <p style={{ color: '#87B6BC', margin: '0.5rem 0 0', fontSize: '0.9rem' }}>
            Our AI analyzes your career goals, skills, and interests to match you with mentors who have walked your desired path.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(153,41,234,0.2)' }}>
        <button
          onClick={() => setView('find-mentor')}
          style={{
            background: 'none', border: 'none', padding: '0.75rem 1.5rem',
            color: view === 'find-mentor' ? '#FF5FCF' : '#87B6BC',
            fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
            borderBottom: view === 'find-mentor' ? '2px solid #FF5FCF' : '2px solid transparent',
            display: 'flex', alignItems: 'center', gap: '0.5rem'
          }}
        >
          <Users size={18} /> Find a Mentor
        </button>
        {user?.role !== 'student' && (
          <button
            onClick={() => setView('be-mentor')}
            style={{
              background: 'none', border: 'none', padding: '0.75rem 1.5rem',
              color: view === 'be-mentor' ? '#FF5FCF' : '#87B6BC',
              fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              borderBottom: view === 'be-mentor' ? '2px solid #FF5FCF' : '2px solid transparent',
              display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}
          >
            <Target size={18} /> Mentor Students
          </button>
        )}
      </div>

      {view === 'find-mentor' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {mentors.map(mentor => (
            <div key={mentor.id} style={{
              background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
              borderRadius: 12, padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', fontWeight: 700
                }}>
                  {mentor.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontWeight: 700 }}>{mentor.name}</h4>
                  <p style={{ color: '#87B6BC', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                    {mentor.position} at {mentor.company}
                  </p>
                  <span style={{ color: '#FF5FCF', fontSize: '0.75rem' }}>
                    {mentor.experience_years} years experience
                  </span>
                </div>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontSize: '0.85rem', color: '#87B6BC', margin: '0 0 0.5rem' }}>Expertise:</h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {mentor.skills?.slice(0, 4).map(skill => (
                    <span key={skill} style={{
                      background: 'rgba(153,41,234,0.2)', border: '1px solid rgba(153,41,234,0.3)',
                      color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.85rem', color: '#87B6BC' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Award size={14} color="#4ADE80" />
                  <span>{mentor.success_rate}% success</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <TrendingUp size={14} color="#FF5FCF" />
                  <span>Match: {mentor.match_score}%</span>
                </div>
              </div>

              <button
                onClick={() => requestMentorship(mentor.id)}
                style={{
                  width: '100%', background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                  border: 'none', color: '#fff', padding: '0.75rem',
                  borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}
              >
                <MessageCircle size={16} /> Request Mentorship
              </button>
            </div>
          ))}
        </div>
      )}

      {view === 'be-mentor' && user?.role !== 'student' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {mentees.map(mentee => (
            <div key={mentee.id} style={{
              background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(153,41,234,0.3)',
              borderRadius: 12, padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', fontWeight: 700
                }}>
                  {mentee.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontWeight: 700 }}>{mentee.name}</h4>
                  <p style={{ color: '#87B6BC', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>Student</p>
                  <span style={{ color: '#FF5FCF', fontSize: '0.75rem' }}>Class of {mentee.graduation_year || 2024}</span>
                </div>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontSize: '0.85rem', color: '#87B6BC', margin: '0 0 0.5rem' }}>Looking for guidance in:</h5>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#fff' }}>
                  {mentee.skills?.slice(0, 3).map(skill => (
                    <li key={skill} style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>{skill}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => requestMentorship(mentee.id)}
                style={{
                  width: '100%', background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                  border: 'none', color: '#fff', padding: '0.75rem',
                  borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit'
                }}
              >
                Offer Mentorship
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MentorshipHub;
