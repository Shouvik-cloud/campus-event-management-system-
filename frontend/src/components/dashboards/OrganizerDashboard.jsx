import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Plus, Users, Calendar, MapPin, Clock, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const OrganizerDashboard = () => {
    const [events, setEvents] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', time: '', venue: ''
    });

    useEffect(() => {
        fetchMyEvents();
    }, []);

    const fetchMyEvents = async () => {
        try {
            const { data } = await api.get('/events');
            setEvents(data);
        } catch (error) {
            toast.error('Failed to load your events');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', formData);
            toast.success('Event created and sent for approval!');
            setShowModal(false);
            setFormData({ title: '', description: '', date: '', time: '', venue: '' });
            fetchMyEvents();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create event');
        }
    };

    return (
        <div className="animate-fade">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '2rem' }}>My Events</h2>
                <button onClick={() => setShowModal(true)} className="btn btn-primary">
                    <Plus size={18} /> Create Event
                </button>
            </div>

            {events.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
                    <p style={{ color: 'var(--text-muted)' }}>You haven't created any events yet.</p>
                </div>
            ) : (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
                    {events.map((event) => (
                        <div key={event._id} className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.25rem' }}>{event.title}</h3>
                                <span className={`badge badge-${event.status}`}>{event.status}</span>
                            </div>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <Calendar size={14} /> {new Date(event.date).toLocaleDateString()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <MapPin size={14} /> {event.venue}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                                    <Users size={16} /> Registrations
                                </button>
                                <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                                    <Edit size={16} /> Edit
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Simple Modal for Event Creation */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(8px)' }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Create New Event</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Event Title</label>
                                <input type="text" className="input-control" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea className="input-control" rows="4" required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Date</label>
                                    <input type="date" className="input-control" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                                </div>
                                <div className="form-group">
                                    <label>Time</label>
                                    <input type="time" className="input-control" required value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Venue</label>
                                <input type="text" className="input-control" required value={formData.venue} onChange={(e) => setFormData({...formData, venue: e.target.value})} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }}>Create & Submit</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default OrganizerDashboard;
