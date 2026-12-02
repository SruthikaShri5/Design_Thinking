import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Bot, Globe, Briefcase, ArrowLeft, Network } from 'lucide-react';
import './auth-styles.css';

const WelcomeStep = ({ setCurrentStep }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="auth-welcome"
  >
    <div className="welcome-content">
      <h1>Join RootsReconnect</h1>
      <p>Connect with your alumni network and accelerate your career growth</p>
      
      <div className="welcome-options">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentStep('register')}
          className="btn-primary large"
        >
          Create New Account
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentStep('login')}
          className="btn-secondary large"
        >
          Sign In
        </motion.button>
      </div>

        <div className="welcome-features">
          <div className="feature-item">
            <span className="feature-icon"><Bot size={16} /></span>
            <span>AI-Powered Matching</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon"><Globe size={16} /></span>
            <span>Global Alumni Network</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon"><Briefcase size={16} /></span>
            <span>Career Opportunities</span>
          </div>
        </div>
    </div>
  </motion.div>
);

const LoginStep = ({ formData, handleChange, handleLogin, setCurrentStep }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="auth-form"
  >
    <div className="form-header">
      <h2>Welcome Back</h2>
      <p>Sign in to your account</p>
    </div>

    <form onSubmit={handleLogin}>
      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />
      </div>

      <div className="form-options">
        <label className="checkbox-label">
          <input type="checkbox" />
          Remember me
        </label>
        <a href="#forgot" className="forgot-link">Forgot password?</a>
      </div>

      <button type="submit" className="btn-primary full-width">
        Sign In
      </button>
    </form>

    <div className="form-footer">
      <p>Don't have an account? 
        <button 
          onClick={() => setCurrentStep('register')}
          className="link-button"
        >
          Sign up
        </button>
      </p>
    </div>
  </motion.div>
);

const RegisterStep = ({ formData, handleChange, nextStep, setCurrentStep }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="auth-form"
  >
    <div className="form-header">
      <h2>Create Account</h2>
      <p>Join thousands of professionals</p>
    </div>

    <div>
      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="Enter your full name"
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label>I am a</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '2px solid #e1e5e9', fontSize: '1rem', background: 'white', color: '#333' }}
        >
          <option value="student">Student</option>
          <option value="alumni">Alumni</option>
          <option value="admin">Administrator</option>
        </select>
        <small style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.5rem', display: 'block' }}>
          {formData.role === 'student' && '✓ Access mentorship, internships, and career guidance'}
          {formData.role === 'alumni' && '✓ Create events, post jobs, and mentor students'}
          {formData.role === 'admin' && '✓ Full system access - Monitor and manage all users, events, and jobs'}
        </small>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create password"
            autoComplete="new-password"
            minLength="6"
            required
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
            autoComplete="new-password"
            minLength="6"
            required
          />
        </div>
      </div>

      <button type="button" onClick={nextStep} className="btn-primary full-width">
        Continue
      </button>
    </div>

    <div className="form-footer">
      <p>Already have an account? 
        <button 
          onClick={() => setCurrentStep('login')}
          className="link-button"
        >
          Sign in
        </button>
      </p>
    </div>
  </motion.div>
);

const ProfileStep = ({ formData, handleChange, handleRegister, setCurrentStep }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="auth-form profile-form"
  >
    <div className="form-header">
      <h2>Complete Your Profile</h2>
      <p>Help us find the best matches for you</p>
    </div>

    <div>
      <div className="form-row">
        <div className="form-group">
          <label>Industry Sector</label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
          >
            <option value="technology">Technology</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
            <option value="education">Education</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="consulting">Consulting</option>
          </select>
        </div>

        <div className="form-group">
          <label>Graduation Year</label>
          <input
            type="number"
            name="graduation_year"
            value={formData.graduation_year}
            onChange={handleChange}
            min="1950"
            max="2024"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Skills & Expertise</label>
        <textarea
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="e.g., Python, Machine Learning, Project Management"
          rows="3"
        />
        <small>Separate skills with commas</small>
      </div>

      <div className="form-group">
        <label>Interests & Goals</label>
        <textarea
          name="interests"
          value={formData.interests}
          onChange={handleChange}
          placeholder="e.g., AI Research, Startups, Mentorship"
          rows="3"
        />
        <small>What are you passionate about?</small>
      </div>

      <div className="form-group">
        <label>What are you looking for?</label>
        <div className="checkbox-group">
          {['networking', 'mentorship', 'job_opportunities', 'collaboration', 'career_advice'].map(option => (
            <label key={option} className="checkbox-label">
              <input
                type="checkbox"
                value={option}
                checked={formData.looking_for.includes(option)}
                onChange={handleChange}
              />
              {option.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </label>
          ))}
        </div>
      </div>

      <div className="form-actions">
        <button 
          type="button"
          onClick={() => setCurrentStep('register')}
          className="btn-secondary"
        >
          Back
        </button>
        <button type="button" onClick={handleRegister} className="btn-primary">
          Create Account
        </button>
      </div>
    </div>
  </motion.div>
);

const Auth = ({ onLogin }) => {
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, login, register, profile
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    role: 'student',
    sector: 'technology',
    graduation_year: 2020,
    skills: '',
    interests: '',
    looking_for: []
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast.error('Please enter email and password');
      return;
    }
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.email,
          password: formData.password
        })
      });

      if (response.ok) {
        const data = await response.json();
        onLogin(data.access_token, data.user);
        toast.success('Welcome back!');
      } else {
        const errorData = await response.json().catch(() => ({ detail: 'Invalid credentials' }));
        toast.error(errorData.detail || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Connection error. Please check if backend is running.');
    }
  };

  const handleRegister = async () => {
    if (!formData.email || !formData.password || !formData.full_name) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    try {
      const { confirmPassword, ...rest } = formData;
      const registerData = {
        email: formData.email,
        password: formData.password,
        full_name: formData.full_name,
        role: formData.role || 'student',
        sector: formData.sector || 'technology',
        graduation_year: parseInt(formData.graduation_year) || 2020,
        skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(s => s) : [],
        interests: formData.interests ? formData.interests.split(',').map(i => i.trim()).filter(i => i) : [],
        looking_for: formData.looking_for || [],
        company: '',
        position: ''
      };

      console.log('Sending registration data:', registerData);

      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData)
      });

      console.log('Registration response status:', response.status);

      if (response.ok) {
        toast.success('Account created! Logging you in...');
        
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.email,
            password: formData.password
          })
        });

        if (loginResponse.ok) {
          const data = await loginResponse.json();
          onLogin(data.access_token, data.user);
          toast.success('Welcome to RootsReconnect!');
        } else {
          toast.error('Account created but login failed. Please try signing in.');
          setCurrentStep('login');
        }
      } else {
        const errorData = await response.json().catch(() => ({ detail: 'Registration failed' }));
        console.error('Registration error response:', errorData);
        toast.error(errorData.detail || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Connection error. Please check if backend is running.');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        looking_for: checked 
          ? [...prev.looking_for, value]
          : prev.looking_for.filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const nextStep = () => {
    if (currentStep === 'welcome') return;
    if (currentStep === 'register') {
      if (!formData.full_name || !formData.email || !formData.password) {
        toast.error('Please fill in all required fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      setCurrentStep('profile');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-sidebar">
        <div className="sidebar-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #9929EA, #FF5FCF)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(153,41,234,0.5)' }}>
              <Network size={16} color="#fff" />
            </div>
            <h3 style={{ margin: 0, padding: 0 }}>RootsReconnect</h3>
          </div>
          <div className="progress-steps">
            <div className={`step ${currentStep === 'welcome' ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <span>Welcome</span>
            </div>
            <div className={`step ${currentStep === 'login' || currentStep === 'register' ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <span>Account</span>
            </div>
            <div className={`step ${currentStep === 'profile' ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <span>Profile</span>
            </div>
          </div>
          <div className="sidebar-image">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop"
              alt="Professional networking"
            />
          </div>
        </div>
      </div>

      <div className="auth-main">
        <button 
          onClick={() => setCurrentStep('welcome')}
          className="back-button"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <WelcomeStep key="welcome" setCurrentStep={setCurrentStep} />
          )}
          {currentStep === 'login' && (
            <LoginStep
              key="login"
              formData={formData}
              handleChange={handleChange}
              handleLogin={handleLogin}
              setCurrentStep={setCurrentStep}
            />
          )}
          {currentStep === 'register' && (
            <RegisterStep
              key="register"
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              setCurrentStep={setCurrentStep}
            />
          )}
          {currentStep === 'profile' && (
            <ProfileStep
              key="profile"
              formData={formData}
              handleChange={handleChange}
              handleRegister={handleRegister}
              setCurrentStep={setCurrentStep}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Auth;
