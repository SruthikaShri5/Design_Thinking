import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, X, Users, Briefcase, Calendar, Sparkles, TrendingUp } from 'lucide-react';

const Notifications = ({ user }) => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const mockNotifications = [
      { id: 1, type: 'connection', title: 'New Connection Request', message: 'Sarah Chen wants to connect', time: '5m ago', unread: true },
      { id: 2, type: 'job', title: 'Job Match Found', message: 'Senior Engineer at Google - 95% match', time: '1h ago', unread: true },
      { id: 3, type: 'event', title: 'Event Reminder', message: 'Tech Networking Mixer starts in 2 days', time: '3h ago', unread: false },
      { id: 4, type: 'ai', title: 'AI Insight', message: 'Complete AWS certification to boost profile by 25%', time: '1d ago', unread: false },
      { id: 5, type: 'connection', title: 'Connection Accepted', message: 'John Smith accepted your request', time: '2d ago', unread: false }
    ];
    setNotifications(mockNotifications);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'connection': return <Users size={20} color="#9929EA" />;
      case 'job': return <Briefcase size={20} color="#4ADE80" />;
      case 'event': return <Calendar size={20} color="#FF5FCF" />;
      case 'ai': return <Sparkles size={20} color="#F6F09F" />;
      default: return <Bell size={20} />;
    }
  };

  const filtered = filter === 'all' ? notifications : notifications.filter(n => n.type === filter);

  return (
    <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Notifications</h1>
        <span style={{ background: 'rgba(153,41,234,0.2)', color: '#FF5FCF', padding: '4px 12px', borderRadius: 20, fontSize: '0.85rem', fontWeight: 600 }}>
          {notifications.filter(n => n.unread).length} New
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'connection', 'job', 'event', 'ai'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              background: filter === f ? 'linear-gradient(135deg, #9929EA, #FF5FCF)' : 'rgba(15,23,42,0.6)',
              border: '1px solid rgba(153,41,234,0.3)',
              color: '#fff', padding: '0.5rem 1rem', borderRadius: 8,
              cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit', fontSize: '0.85rem'
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filtered.map((notif, idx) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            style={{
              background: notif.unread ? 'rgba(153,41,234,0.1)' : 'rgba(15,23,42,0.6)',
              border: `1px solid ${notif.unread ? 'rgba(153,41,234,0.4)' : 'rgba(153,41,234,0.2)'}`,
              borderRadius: 12, padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem'
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'rgba(153,41,234,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {getIcon(notif.type)}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{notif.title}</h3>
              <p style={{ color: '#87B6BC', fontSize: '0.9rem', margin: '0.25rem 0 0' }}>{notif.message}</p>
              <span style={{ color: '#666', fontSize: '0.75rem' }}>{notif.time}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {notif.unread && (
                <button
                  onClick={() => markAsRead(notif.id)}
                  style={{
                    background: 'rgba(74,222,128,0.2)', border: '1px solid rgba(74,222,128,0.3)',
                    color: '#4ADE80', padding: '0.5rem', borderRadius: 8, cursor: 'pointer'
                  }}
                >
                  <Check size={16} />
                </button>
              )}
              <button
                onClick={() => deleteNotification(notif.id)}
                style={{
                  background: 'rgba(179,86,86,0.2)', border: '1px solid rgba(179,86,86,0.3)',
                  color: '#B35656', padding: '0.5rem', borderRadius: 8, cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
