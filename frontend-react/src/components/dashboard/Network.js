import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, UserCheck, UserX, MessageCircle, Search, Filter, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const Network = ({ user }) => {
  const [connections, setConnections] = useState([]);
  const [pending, setPending] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [view, setView] = useState('connections');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchConnections();
    fetchPending();
    fetchSuggestions();
  }, []);

  const fetchConnections = async () => {
    const mockConnections = [
      {
        id: 1,
        name: 'Sarah Chen',
        title: 'Senior Data Scientist',
        company: 'Google',
        sector: 'technology',
        graduationYear: 2018,
        mutualConnections: 12,
        lastInteraction: '2 days ago',
        avatar: 'SC'
      },
      {
        id: 2,
        name: 'Mike Johnson',
        title: 'Product Manager',
        company: 'Microsoft',
        sector: 'technology',
        graduationYear: 2019,
        mutualConnections: 8,
        lastInteraction: '1 week ago',
        avatar: 'MJ'
      }
    ];
    setConnections(mockConnections);
  };

  const fetchPending = async () => {
    const mockPending = [
      {
        id: 3,
        name: 'Emily Rodriguez',
        title: 'UX Designer',
        company: 'Apple',
        sector: 'technology',
        graduationYear: 2020,
        mutualConnections: 5,
        message: 'Hi! I saw we both work in tech. Would love to connect!',
        avatar: 'ER'
      }
    ];
    setPending(mockPending);
  };

  const fetchSuggestions = async () => {
    const mockSuggestions = [
      {
        id: 4,
        name: 'David Kim',
        title: 'Engineering Manager',
        company: 'Amazon',
        sector: 'technology',
        graduationYear: 2017,
        mutualConnections: 15,
        matchScore: 92,
        avatar: 'DK'
      },
      {
        id: 5,
        name: 'Lisa Wang',
        title: 'AI Researcher',
        company: 'OpenAI',
        sector: 'technology',
        graduationYear: 2019,
        mutualConnections: 7,
        matchScore: 88,
        avatar: 'LW'
      }
    ];
    setSuggestions(mockSuggestions);
  };

  const acceptConnection = (id) => {
    const connection = pending.find(p => p.id === id);
    setConnections([...connections, connection]);
    setPending(pending.filter(p => p.id !== id));
    toast.success('Connection accepted!');
  };

  const declineConnection = (id) => {
    setPending(pending.filter(p => p.id !== id));
    toast.success('Request declined');
  };

  const sendConnectionRequest = (id) => {
    setSuggestions(suggestions.filter(s => s.id !== id));
    toast.success('Connection request sent!');
  };

  const messageConnection = (name) => {
    toast.success(`Opening chat with ${name}...`);
  };

  const filteredConnections = connections.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="network-container">
      <div className="network-header">
        <div>
          <h2>My Network</h2>
          <p>Manage your professional connections</p>
        </div>
        <div className="network-stats-mini">
          <div className="stat-mini">
            <Users size={20} />
            <span>{connections.length} Connections</span>
          </div>
          <div className="stat-mini">
            <UserPlus size={20} />
            <span>{pending.length} Pending</span>
          </div>
        </div>
      </div>

      {/* View Tabs */}
      <div className="network-tabs">
        <button 
          className={view === 'connections' ? 'active' : ''}
          onClick={() => setView('connections')}
        >
          <UserCheck size={18} />
          Connections ({connections.length})
        </button>
        <button 
          className={view === 'pending' ? 'active' : ''}
          onClick={() => setView('pending')}
        >
          <UserPlus size={18} />
          Pending ({pending.length})
        </button>
        <button 
          className={view === 'suggestions' ? 'active' : ''}
          onClick={() => setView('suggestions')}
        >
          <TrendingUp size={18} />
          Suggestions ({suggestions.length})
        </button>
      </div>

      {/* Search Bar */}
      {view === 'connections' && (
        <div className="network-search">
          <Search size={20} />
          <input 
            type="text"
            placeholder="Search connections by name or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      {/* Connections View */}
      {view === 'connections' && (
        <div className="connections-grid">
          <AnimatePresence>
            {filteredConnections.map((connection, idx) => (
              <motion.div
                key={connection.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
                className="connection-card"
              >
                <div className="connection-avatar">{connection.avatar}</div>
                <div className="connection-info">
                  <h4>{connection.name}</h4>
                  <p className="connection-title">{connection.title}</p>
                  <p className="connection-company">{connection.company}</p>
                  <div className="connection-meta">
                    <span>Class of {connection.graduationYear}</span>
                    <span>•</span>
                    <span>{connection.mutualConnections} mutual</span>
                  </div>
                  <p className="connection-last-interaction">Last interaction: {connection.lastInteraction}</p>
                </div>
                <div className="connection-actions">
                  <button 
                    className="btn-message"
                    onClick={() => messageConnection(connection.name)}
                  >
                    <MessageCircle size={16} />
                    Message
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pending Requests View */}
      {view === 'pending' && (
        <div className="pending-list">
          {pending.length === 0 ? (
            <div className="empty-state">
              <UserPlus size={48} />
              <h3>No pending requests</h3>
              <p>You're all caught up!</p>
            </div>
          ) : (
            pending.map((request, idx) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="pending-card"
              >
                <div className="pending-avatar">{request.avatar}</div>
                <div className="pending-info">
                  <h4>{request.name}</h4>
                  <p className="pending-title">{request.title} at {request.company}</p>
                  <p className="pending-meta">
                    Class of {request.graduationYear} • {request.mutualConnections} mutual connections
                  </p>
                  {request.message && (
                    <div className="pending-message">
                      <MessageCircle size={14} />
                      <p>{request.message}</p>
                    </div>
                  )}
                </div>
                <div className="pending-actions">
                  <button 
                    className="btn-accept"
                    onClick={() => acceptConnection(request.id)}
                  >
                    <UserCheck size={16} />
                    Accept
                  </button>
                  <button 
                    className="btn-decline"
                    onClick={() => declineConnection(request.id)}
                  >
                    <UserX size={16} />
                    Decline
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* Suggestions View */}
      {view === 'suggestions' && (
        <div className="suggestions-grid">
          {suggestions.map((suggestion, idx) => (
            <motion.div
              key={suggestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="suggestion-card"
            >
              <div className="suggestion-match-badge">
                {suggestion.matchScore}% Match
              </div>
              <div className="suggestion-avatar">{suggestion.avatar}</div>
              <h4>{suggestion.name}</h4>
              <p className="suggestion-title">{suggestion.title}</p>
              <p className="suggestion-company">{suggestion.company}</p>
              <div className="suggestion-meta">
                <span>Class of {suggestion.graduationYear}</span>
                <span>•</span>
                <span>{suggestion.mutualConnections} mutual</span>
              </div>
              <button 
                className="btn-connect"
                onClick={() => sendConnectionRequest(suggestion.id)}
              >
                <UserPlus size={16} />
                Connect
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Network;