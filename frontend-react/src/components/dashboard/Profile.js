import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, Award, Target, TrendingUp, Edit2, Save, Camera, Globe, Linkedin, Github, Twitter, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = ({ user }) => {
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: user?.full_name || '',
    bio: user?.bio || '',
    sector: user?.sector || 'technology',
    graduation_year: user?.graduation_year || 2020,
    skills: user?.skills?.join(', ') || '',
    interests: user?.interests?.join(', ') || '',
    location: user?.location || '',
    phone: user?.phone || '',
    linkedin: user?.linkedin || '',
    github: user?.github || '',
    twitter: user?.twitter || '',
    website: user?.website || '',
    current_role: user?.current_role || '',
    company: user?.company || '',
    achievements: user?.achievements || []
  });
  const [profileScore, setProfileScore] = useState(0);

  useEffect(() => {
    calculateProfileScore();
  }, [profileData]);

  const calculateProfileScore = () => {
    let score = 0;
    if (profileData.full_name) score += 10;
    if (profileData.bio) score += 15;
    if (profileData.skills) score += 20;
    if (profileData.interests) score += 15;
    if (profileData.location) score += 10;
    if (profileData.linkedin) score += 10;
    if (profileData.current_role) score += 20;
    setProfileScore(score);
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const updateData = {
        ...profileData,
        skills: profileData.skills.split(',').map(s => s.trim()).filter(s => s),
        interests: profileData.interests.split(',').map(i => i.trim()).filter(i => i)
      };
      
      const res = await fetch('/api/users/me', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      });

      if (res.ok) {
        toast.success('Profile updated successfully!');
        setEditing(false);
      }
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="profile-header-card"
      >
        <div className="profile-banner">
          <div className="profile-score-badge">
            <div className="score-circle" style={{ background: `conic-gradient(#667eea ${profileScore * 3.6}deg, #e5e7eb ${profileScore * 3.6}deg)` }}>
              <div className="score-inner">
                <span className="score-value">{profileScore}%</span>
              </div>
            </div>
            <p>Profile Strength</p>
          </div>
        </div>
        
        <div className="profile-main-info">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {user?.full_name?.charAt(0)}
              <button className="avatar-upload-btn">
                <Camera size={16} />
              </button>
            </div>
          </div>
          
          <div className="profile-identity">
            {editing ? (
              <input 
                type="text"
                name="full_name"
                value={profileData.full_name}
                onChange={handleChange}
                className="profile-name-input"
              />
            ) : (
              <h2>{profileData.full_name}</h2>
            )}
            
            {editing ? (
              <input 
                type="text"
                name="current_role"
                value={profileData.current_role}
                onChange={handleChange}
                placeholder="Current Role"
                className="profile-role-input"
              />
            ) : (
              <p className="profile-role">{profileData.current_role || 'Add your current role'}</p>
            )}
            
            <div className="profile-meta-tags">
              <span className="meta-tag">
                <Briefcase size={14} />
                {profileData.sector}
              </span>
              <span className="meta-tag">
                <Calendar size={14} />
                Class of {profileData.graduation_year}
              </span>
              {profileData.location && (
                <span className="meta-tag">
                  <MapPin size={14} />
                  {profileData.location}
                </span>
              )}
            </div>
          </div>

          <div className="profile-actions">
            {editing ? (
              <>
                <button className="btn-save" onClick={handleSave}>
                  <Save size={18} />
                  Save Changes
                </button>
                <button className="btn-cancel" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="btn-edit" onClick={() => setEditing(true)}>
                <Edit2 size={18} />
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <div className="profile-content-grid">
        {/* About Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="profile-section"
        >
          <div className="section-header">
            <User size={20} />
            <h3>About</h3>
          </div>
          {editing ? (
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleChange}
              placeholder="Tell your story..."
              rows="4"
              className="profile-textarea"
            />
          ) : (
            <p className="profile-bio">{profileData.bio || 'Add a bio to tell your story'}</p>
          )}
        </motion.div>

        {/* Skills Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="profile-section"
        >
          <div className="section-header">
            <Award size={20} />
            <h3>Skills & Expertise</h3>
          </div>
          {editing ? (
            <textarea
              name="skills"
              value={profileData.skills}
              onChange={handleChange}
              placeholder="Python, React, Machine Learning..."
              rows="3"
              className="profile-textarea"
            />
          ) : (
            <div className="skills-cloud">
              {profileData.skills.split(',').filter(s => s.trim()).map((skill, idx) => (
                <span key={idx} className="skill-bubble">{skill.trim()}</span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Interests Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="profile-section"
        >
          <div className="section-header">
            <Target size={20} />
            <h3>Interests & Goals</h3>
          </div>
          {editing ? (
            <textarea
              name="interests"
              value={profileData.interests}
              onChange={handleChange}
              placeholder="AI, Startups, Mentorship..."
              rows="3"
              className="profile-textarea"
            />
          ) : (
            <div className="interests-list">
              {profileData.interests.split(',').filter(i => i.trim()).map((interest, idx) => (
                <span key={idx} className="interest-tag">{interest.trim()}</span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Contact & Social */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="profile-section"
        >
          <div className="section-header">
            <Globe size={20} />
            <h3>Contact & Social</h3>
          </div>
          <div className="contact-grid">
            {editing ? (
              <>
                <div className="contact-input-group">
                  <Mail size={16} />
                  <input type="email" name="email" value={user?.email} disabled className="contact-input" />
                </div>
                <div className="contact-input-group">
                  <Phone size={16} />
                  <input type="tel" name="phone" value={profileData.phone} onChange={handleChange} placeholder="Phone" className="contact-input" />
                </div>
                <div className="contact-input-group">
                  <MapPin size={16} />
                  <input type="text" name="location" value={profileData.location} onChange={handleChange} placeholder="Location" className="contact-input" />
                </div>
                <div className="contact-input-group">
                  <Linkedin size={16} />
                  <input type="text" name="linkedin" value={profileData.linkedin} onChange={handleChange} placeholder="LinkedIn URL" className="contact-input" />
                </div>
                <div className="contact-input-group">
                  <Github size={16} />
                  <input type="text" name="github" value={profileData.github} onChange={handleChange} placeholder="GitHub URL" className="contact-input" />
                </div>
                <div className="contact-input-group">
                  <Twitter size={16} />
                  <input type="text" name="twitter" value={profileData.twitter} onChange={handleChange} placeholder="Twitter URL" className="contact-input" />
                </div>
              </>
            ) : (
              <>
                {user?.email && (
                  <a href={`mailto:${user.email}`} className="contact-link">
                    <Mail size={16} />
                    {user.email}
                  </a>
                )}
                {profileData.phone && (
                  <a href={`tel:${profileData.phone}`} className="contact-link">
                    <Phone size={16} />
                    {profileData.phone}
                  </a>
                )}
                {profileData.linkedin && (
                  <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                )}
                {profileData.github && (
                  <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <Github size={16} />
                    GitHub
                  </a>
                )}
              </>
            )}
          </div>
        </motion.div>

        {/* Career Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="profile-section career-stats"
        >
          <div className="section-header">
            <TrendingUp size={20} />
            <h3>Career Impact</h3>
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <h4>234</h4>
              <p>Profile Views</p>
            </div>
            <div className="stat-item">
              <h4>42</h4>
              <p>Connections</p>
            </div>
            <div className="stat-item">
              <h4>15</h4>
              <p>Endorsements</p>
            </div>
            <div className="stat-item">
              <h4>8</h4>
              <p>Referrals Given</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Profile Completion Tips */}
      {profileScore < 100 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="profile-tips"
        >
          <h4>Complete your profile to unlock more opportunities</h4>
          <ul>
            {!profileData.bio && <li>Add a compelling bio (+15%)</li>}
            {!profileData.skills && <li>List your skills (+20%)</li>}
            {!profileData.linkedin && <li>Connect your LinkedIn (+10%)</li>}
            {!profileData.current_role && <li>Add your current role (+20%)</li>}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Profile;