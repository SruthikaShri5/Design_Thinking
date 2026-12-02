import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Video, Clock, Star, Bell, Share2, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Events = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('upcoming');
  const [registered, setRegistered] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    type: 'virtual',
    location: '',
    max_attendees: 100,
    description: '',
    tags: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/events', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setEvents(data.events || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      const eventData = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
      };
      
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData)
      });
      
      if (res.ok) {
        toast.success('Event created successfully!');
        setShowCreateModal(false);
        setFormData({
          title: '',
          date: '',
          time: '',
          type: 'virtual',
          location: '',
          max_attendees: 100,
          description: '',
          tags: ''
        });
        fetchEvents();
      } else {
        toast.error('Failed to create event');
      }
    } catch (err) {
      toast.error('Error creating event');
    }
  };

  const registerEvent = (eventId) => {
    if (registered.includes(eventId)) {
      setRegistered(registered.filter(id => id !== eventId));
      toast.success('Registration cancelled');
    } else {
      setRegistered([...registered, eventId]);
      toast.success('Successfully registered!');
    }
  };

  const shareEvent = (event) => {
    navigator.clipboard.writeText(`Check out: ${event.title} on ${event.date}`);
    toast.success('Event link copied to clipboard!');
  };

  const filteredEvents = events.filter(event => {
    if (filter === 'upcoming') return new Date(event.date) >= new Date();
    if (filter === 'registered') return registered.includes(event.id);
    if (filter === 'virtual') return event.type === 'virtual';
    if (filter === 'in-person') return event.type === 'in-person';
    return true;
  });

  const canCreateEvent = user?.role === 'admin' || user?.role === 'alumni';

  return (
    <div className="events-container">
      <div className="events-header">
        <div>
          <h2>Alumni Events</h2>
          <p>Discover networking opportunities and professional development</p>
        </div>
        {canCreateEvent && (
          <button className="btn-create-event" onClick={() => setShowCreateModal(true)}>
            <Plus size={18} />
            Create Event
          </button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="events-stats">
        <div className="stat-box">
          <Calendar className="stat-icon" />
          <div>
            <h4>{events.length}</h4>
            <p>Upcoming Events</p>
          </div>
        </div>
        <div className="stat-box">
          <CheckCircle className="stat-icon" />
          <div>
            <h4>{registered.length}</h4>
            <p>Registered</p>
          </div>
        </div>
        <div className="stat-box">
          <Users className="stat-icon" />
          <div>
            <h4>{events.reduce((sum, e) => sum + (e.attendees || 0), 0)}</h4>
            <p>Total Attendees</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="events-filters">
        {['upcoming', 'registered', 'virtual', 'in-person'].map(f => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="events-list">
        {filteredEvents.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`event-card ${event.featured ? 'featured' : ''}`}
          >
            {event.featured && (
              <div className="featured-badge">
                <Star size={14} fill="currentColor" />
                Featured
              </div>
            )}

            <div className="event-main">
              <div className="event-date-box">
                <div className="date-month">{new Date(event.date).toLocaleDateString('en', { month: 'short' })}</div>
                <div className="date-day">{new Date(event.date).getDate()}</div>
              </div>

              <div className="event-content">
                <h3>{event.title}</h3>
                <p className="event-description">{event.description}</p>

                <div className="event-meta">
                  <span className="meta-item">
                    <Clock size={16} />
                    {event.time}
                  </span>
                  {event.type === 'virtual' && (
                    <span className="meta-item">
                      <Video size={16} />
                      Virtual Event
                    </span>
                  )}
                  {event.location && (
                    <span className="meta-item">
                      <MapPin size={16} />
                      {event.location}
                    </span>
                  )}
                  <span className="meta-item">
                    <Users size={16} />
                    {event.attendees || 0}/{event.max_attendees} attending
                  </span>
                </div>

                {event.tags && event.tags.length > 0 && (
                  <div className="event-tags">
                    {event.tags.map(tag => (
                      <span key={tag} className="event-tag">{tag}</span>
                    ))}
                  </div>
                )}

                {event.speakers && event.speakers.length > 0 && (
                  <div className="event-speakers">
                    <p className="speakers-label">Speakers:</p>
                    <div className="speakers-list">
                      {event.speakers.map(speaker => (
                        <span key={speaker} className="speaker-badge">{speaker}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="event-actions">
              <button
                className={`btn-register ${registered.includes(event.id) ? 'registered' : ''}`}
                onClick={() => registerEvent(event.id)}
              >
                {registered.includes(event.id) ? (
                  <>
                    <CheckCircle size={18} />
                    Registered
                  </>
                ) : (
                  <>
                    <Bell size={18} />
                    Register
                  </>
                )}
              </button>
              <button className="btn-share" onClick={() => shareEvent(event)}>
                <Share2 size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="empty-state">
          <Calendar size={48} />
          <h3>No events found</h3>
          <p>Check back later for new events</p>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Create New Event</h3>
            <form onSubmit={createEvent}>
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Event Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="virtual">Virtual</option>
                    <option value="in-person">In-Person</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Max Attendees</label>
                  <input
                    type="number"
                    value={formData.max_attendees}
                    onChange={(e) => setFormData({...formData, max_attendees: parseInt(e.target.value)})}
                    min="1"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="Virtual link or physical address"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Tags (comma separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  placeholder="e.g., Networking, Career, Technology"
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;