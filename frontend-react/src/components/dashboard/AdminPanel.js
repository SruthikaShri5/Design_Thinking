import React, { useState, useEffect } from 'react';
import { Users, Trash2, Shield, TrendingUp, Calendar, Briefcase, Edit, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPanel = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    full_name: '',
    role: 'student',
    sector: 'technology',
    graduation_year: 2020,
    password: ''
  });

  useEffect(() => {
    fetchUsers();
    fetchAnalytics();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/analytics/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (email) => {
    if (!window.confirm(`Delete user ${email}?`)) return;
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/admin/users/${email}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        toast.success('User deleted');
        fetchUsers();
        fetchAnalytics();
      }
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({
      email: '',
      full_name: '',
      role: 'student',
      sector: 'technology',
      graduation_year: 2020,
      password: ''
    });
    setShowModal(true);
  };

  const openEditModal = (u) => {
    setEditingUser(u);
    setFormData({
      email: u.email,
      full_name: u.full_name,
      role: u.role,
      sector: u.sector,
      graduation_year: u.graduation_year,
      password: ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      
      if (editingUser) {
        // Update user
        const updateData = { ...formData };
        delete updateData.email;
        if (!updateData.password) delete updateData.password;
        
        const res = await fetch(`/api/admin/users/${editingUser.email}`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updateData)
        });
        
        if (res.ok) {
          toast.success('User updated');
          setShowModal(false);
          fetchUsers();
        } else {
          toast.error('Failed to update user');
        }
      } else {
        // Create user
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...formData,
            skills: [],
            interests: [],
            looking_for: []
          })
        });
        
        if (res.ok) {
          toast.success('User created');
          setShowModal(false);
          fetchUsers();
          fetchAnalytics();
        } else {
          const error = await res.json();
          toast.error(error.detail || 'Failed to create user');
        }
      }
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  if (loading) return <div className="loading-state"><div className="spinner" /></div>;

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2><Shield size={24} /> Admin Dashboard</h2>
        <p>Monitor and manage the entire platform</p>
      </div>

      {/* Analytics Cards */}
      {analytics && (
        <div className="admin-stats">
          <div className="admin-stat-card">
            <Users size={32} />
            <div>
              <h3>{analytics.total_users}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <Shield size={32} />
            <div>
              <h3>{analytics.total_alumni}</h3>
              <p>Alumni</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <Users size={32} />
            <div>
              <h3>{analytics.total_students}</h3>
              <p>Students</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <TrendingUp size={32} />
            <div>
              <h3>{analytics.total_connections}</h3>
              <p>Connections</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <Calendar size={32} />
            <div>
              <h3>{analytics.total_events}</h3>
              <p>Events</p>
            </div>
          </div>
          <div className="admin-stat-card">
            <Briefcase size={32} />
            <div>
              <h3>{analytics.total_jobs}</h3>
              <p>Jobs</p>
            </div>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="admin-users-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>User Management</h3>
          <button onClick={openCreateModal} style={{
            background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
            border: 'none', color: '#fff', padding: '0.75rem 1.5rem',
            borderRadius: 8, fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '0.5rem'
          }}>
            <Plus size={18} /> Add User
          </button>
        </div>
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Sector</th>
                <th>Graduation Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.email}>
                  <td>{u.full_name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`role-badge ${u.role}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>{u.sector}</td>
                  <td>{u.graduation_year}</td>
                  <td>
                    {u.email !== user.email && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={() => openEditModal(u)}
                          style={{
                            background: 'rgba(153,41,234,0.2)',
                            border: '1px solid rgba(153,41,234,0.3)',
                            color: '#9929EA', padding: '0.5rem',
                            borderRadius: 6, cursor: 'pointer'
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => deleteUser(u.email)}
                          className="btn-delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#0f172a', borderRadius: 16, padding: '2rem',
            width: '90%', maxWidth: 500, border: '1px solid rgba(153,41,234,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>{editingUser ? 'Edit User' : 'Create User'}</h3>
              <button onClick={() => setShowModal(false)} style={{
                background: 'none', border: 'none', color: '#87B6BC', cursor: 'pointer'
              }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Full Name</label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  required
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'rgba(15,23,42,0.6)', color: '#fff'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={!!editingUser}
                  required
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'rgba(15,23,42,0.6)', color: '#fff'
                  }}
                />
              </div>
              
              {!editingUser && (
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required={!editingUser}
                    style={{
                      width: '100%', padding: '0.75rem', borderRadius: 8,
                      border: '1px solid rgba(153,41,234,0.3)',
                      background: 'rgba(15,23,42,0.6)', color: '#fff'
                    }}
                  />
                </div>
              )}
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'rgba(15,23,42,0.6)', color: '#fff'
                  }}
                >
                  <option value="student">Student</option>
                  <option value="alumni">Alumni</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Sector</label>
                <select
                  value={formData.sector}
                  onChange={(e) => setFormData({...formData, sector: e.target.value})}
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'rgba(15,23,42,0.6)', color: '#fff'
                  }}
                >
                  <option value="technology">Technology</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="education">Education</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="consulting">Consulting</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#87B6BC' }}>Graduation Year</label>
                <input
                  type="number"
                  value={formData.graduation_year}
                  onChange={(e) => setFormData({...formData, graduation_year: parseInt(e.target.value)})}
                  min="1950"
                  max="2030"
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'rgba(15,23,42,0.6)', color: '#fff'
                  }}
                />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1, padding: '0.75rem', borderRadius: 8,
                    border: '1px solid rgba(153,41,234,0.3)',
                    background: 'transparent', color: '#87B6BC',
                    cursor: 'pointer', fontWeight: 600
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1, padding: '0.75rem', borderRadius: 8,
                    border: 'none',
                    background: 'linear-gradient(135deg, #9929EA, #FF5FCF)',
                    color: '#fff', cursor: 'pointer', fontWeight: 600
                  }}
                >
                  {editingUser ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
