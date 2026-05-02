import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Check, X, Eye, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get('/events');
            setEvents(data);
        } catch (error) {
            toast.error('Failed to load events');
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/events/${id}/status`, { status });
            toast.success(`Event ${status} successfully`);
            fetchEvents();
        } catch (error) {
            toast.error('Failed to update event status');
        }
    };

    return (
        <div className="animate-fade">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                    <ShieldAlert className="text-accent" size={24} />
                </div>
                <h2 style={{ fontSize: '2rem' }}>Moderation Queue</h2>
            </div>

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '1.25rem' }}>Event Title</th>
                            <th style={{ padding: '1.25rem' }}>Organizer</th>
                            <th style={{ padding: '1.25rem' }}>Date</th>
                            <th style={{ padding: '1.25rem' }}>Status</th>
                            <th style={{ padding: '1.25rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.length === 0 ? (
                            <tr><td colSpan="5" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>No events to review.</td></tr>
                        ) : (
                            events.map((event) => (
                                <tr key={event._id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '1.25rem', fontWeight: 600 }}>{event.title}</td>
                                    <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{event.organizer.name}</td>
                                    <td style={{ padding: '1.25rem' }}>{new Date(event.date).toLocaleDateString()}</td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <span className={`badge badge-${event.status}`}>{event.status}</span>
                                    </td>
                                    <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button className="btn btn-secondary" style={{ padding: '0.4rem' }} title="View Details">
                                                <Eye size={16} />
                                            </button>
                                            {event.status === 'pending' && (
                                                <>
                                                    <button 
                                                        onClick={() => handleUpdateStatus(event._id, 'approved')}
                                                        className="btn btn-primary" 
                                                        style={{ padding: '0.4rem', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none' }}
                                                        title="Approve"
                                                    >
                                                        <Check size={16} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleUpdateStatus(event._id, 'rejected')}
                                                        className="btn btn-accent" 
                                                        style={{ padding: '0.4rem' }}
                                                        title="Reject"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
