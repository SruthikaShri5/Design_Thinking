import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, BarChart3, Briefcase,
  CalendarDays, Network, User, LogOut, Menu, X,
  TrendingUp, Star, Bell, Shield
} from 'lucide-react';
import Home from './dashboard/Home';
import Matches from './dashboard/Matches';
import Analytics from './dashboard/Analytics';
import Jobs from './dashboard/Jobs';
import Events from './dashboard/Events';
import NetworkComp from './dashboard/Network';
import Profile from './dashboard/Profile';
import AdminPanel from './dashboard/AdminPanel';
import MentorshipHub from './dashboard/MentorshipHub';
import CareerAdvisor from './dashboard/CareerAdvisor';
import Notifications from './dashboard/Notifications';

const Dashboard = ({ user, onLogout }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    ...(user?.role === 'admin' ? [
      { path: '/dashboard/admin', label: 'Admin Panel', icon: <Shield size={18} /> }
    ] : []),
    { path: '/dashboard/matches', label: 'AI Matches', icon: <Sparkles size={18} /> },
    { path: '/dashboard/career', label: 'Career Advisor', icon: <TrendingUp size={18} /> },
    { path: '/dashboard/analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
    { path: '/dashboard/jobs', label: 'Job Board', icon: <Briefcase size={18} /> },
    { path: '/dashboard/events', label: 'Events', icon: <CalendarDays size={18} /> },
    { path: '/dashboard/mentorship', label: 'Mentorship Hub', icon: <Star size={18} /> },
    { path: '/dashboard/notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { path: '/dashboard/network', label: 'My Network', icon: <Network size={18} /> },
    { path: '/dashboard/profile', label: 'Profile', icon: <User size={18} /> }
  ];

  const sidebarStyle = {
    width: 260,
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #060006 0%, #000 100%)',
    borderRight: '1px solid rgba(153,41,234,0.2)',
    display: 'flex',
    flexDirection: 'column',
    padding: '0',
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 100,
    transition: 'transform 0.3s ease'
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#030303', fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* Sidebar */}
      <motion.div
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        style={{ ...sidebarStyle, transform: sidebarOpen || window.innerWidth > 768 ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        {/* Logo */}
        <div style={{ padding: '1.5rem 1.5rem 1rem', borderBottom: '1px solid rgba(153,41,234,0.15)' }}>
          <span style={{
            fontSize: '1.3rem', fontWeight: 800,
            background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>RootsReconnect</span>
        </div>

        {/* User Info */}
        {user && (
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(153,41,234,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', fontWeight: 700, color: '#fff', flexShrink: 0
              }}>
                {(user.full_name || 'U')[0].toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.full_name}</div>
                <div style={{ color: '#87B6BC', fontSize: '0.75rem' }}>{user.sector}</div>
              </div>
            </div>
          </div>
        )}

        {/* Nav Items */}
        <nav style={{ flex: 1, padding: '1rem 0.75rem', overflowY: 'auto' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem', borderRadius: 10, marginBottom: 4,
                  textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem',
                  transition: 'all 0.2s',
                  background: isActive ? 'linear-gradient(135deg, rgba(153,41,234,0.2), rgba(255,95,207,0.1))' : 'transparent',
                  color: isActive ? '#fff' : '#87B6BC',
                  border: isActive ? '1px solid rgba(153,41,234,0.3)' : '1px solid transparent'
                }}
              >
                <span style={{ color: isActive ? '#FF5FCF' : 'inherit' }}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Network Score Card */}
        <div style={{ padding: '1rem 1.25rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(153,41,234,0.15), rgba(255,95,207,0.1))',
            border: '1px solid rgba(153,41,234,0.25)',
            borderRadius: 14, padding: '1rem', marginBottom: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '0.75rem'
          }}>
            <div style={{ color: '#F6F09F' }}><Star size={20} fill="#F6F09F" /></div>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>Network Score</div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>8.7 / 10</div>
            </div>
            <div style={{ marginLeft: 'auto' }}><TrendingUp size={16} color="#9929EA" /></div>
          </div>
          <button
            onClick={onLogout}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              background: 'rgba(179,86,86,0.15)', border: '1px solid rgba(179,86,86,0.3)',
              color: '#B35656', padding: '0.7rem', borderRadius: 10,
              cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem',
              transition: 'all 0.3s', fontFamily: 'inherit'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(179,86,86,0.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(179,86,86,0.15)'; }}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </motion.div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 99 }}
        />
      )}

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: 260, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <div style={{
          padding: '1rem 2rem', borderBottom: '1px solid rgba(153,41,234,0.15)',
          display: 'flex', alignItems: 'center', gap: '1rem',
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)',
          position: 'sticky', top: 0, zIndex: 50
        }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: 'none', border: 'none', color: '#87B6BC', cursor: 'pointer', display: 'none' }}
            className="mobile-menu-btn"
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          {user && (
            <div>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Welcome back, </span>
              <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.85rem' }}>{user.full_name}</span>
            </div>
          )}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(153,41,234,0.15)', border: '1px solid rgba(153,41,234,0.3)', color: '#FF5FCF', padding: '4px 12px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>
              <Sparkles size={12} /> AI Active
            </span>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ flex: 1, padding: '0', color: '#fff', overflowX: 'hidden' }}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home user={user} />} />
              {user?.role === 'admin' && (
                <Route path="/admin" element={<AdminPanel user={user} />} />
              )}
              <Route path="/matches" element={<Matches user={user} />} />
              <Route path="/career" element={<CareerAdvisor user={user} />} />
              <Route path="/analytics" element={<Analytics user={user} />} />
              <Route path="/jobs" element={<Jobs user={user} />} />
              <Route path="/events" element={<Events user={user} />} />
              <Route path="/mentorship" element={<MentorshipHub user={user} />} />
              <Route path="/notifications" element={<Notifications user={user} />} />
              <Route path="/network" element={<NetworkComp user={user} />} />
              <Route path="/profile" element={<Profile user={user} />} />
            </Routes>
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
