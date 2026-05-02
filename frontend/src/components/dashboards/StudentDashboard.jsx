import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [eventsRes, regsRes] = await Promise.all([
                api.get('/events'),
                api.get('/registrations/my')
            ]);
            setEvents(eventsRes.data);
            setRegistrations(regsRes.data);
        } catch (error) {
            toast.error('Failed to load dashboard data');
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await api.post('/registrations', { eventId });
            toast.success('Successfully registered!');
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
        }
    };

    const isRegistered = (eventId) => {
        return registrations.some(reg => reg.event._id === eventId);
    };

    return (
        <div className="animate-fade">
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Available Events</h2>
            
            {events.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No events available at the moment. Check back later!</p>
                </div>
            ) : (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
                    {events.map((event) => (
                        <motion.div 
                            key={event._id}
                            whileHover={{ y: -5 }}
                            className="glass-card"
                            style={{ padding: '0', overflow: 'hidden' }}
                        >
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.25rem' }}>{event.title}</h3>
                                    {isRegistered(event._id) && (
                                        <span className="badge badge-approved" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                            <CheckCircle size={12} /> Registered
                                        </span>
                                    )}
                                </div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {event.description}
                                </p>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        <Calendar size={16} className="text-primary" /> {new Date(event.date).toLocaleDateString()}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        <Clock size={16} className="text-secondary" /> {event.time}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        <MapPin size={16} className="text-accent" /> {event.venue}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <Link to={`/event/${event._id}`} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Details</Link>
                                    {!isRegistered(event._id) && (
                                        <button 
                                            onClick={() => handleRegister(event._id)} 
                                            className="btn btn-primary" 
                                            style={{ flex: 1, justifyContent: 'center' }}
                                        >
                                            Register
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
