import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-toastify';
import { Calendar, MapPin, Clock, ArrowLeft, Star, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [feedbacks, setFeedbacks] = useState([]);
    const [newFeedback, setNewFeedback] = useState({ rating: 5, comment: '' });

    useEffect(() => {
        fetchEventDetails();
        fetchFeedbacks();
    }, [id]);

    const fetchEventDetails = async () => {
        try {
            const { data } = await api.get(`/events/${id}`);
            setEvent(data);
        } catch (error) {
            toast.error('Failed to load event details');
            navigate('/dashboard');
        }
    };

    const fetchFeedbacks = async () => {
        try {
            const { data } = await api.get(`/feedback/event/${id}`);
            setFeedbacks(data);
        } catch (error) {
            console.error('Failed to load feedbacks');
        }
    };

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/feedback', { eventId: id, ...newFeedback });
            toast.success('Feedback submitted!');
            setNewFeedback({ rating: 5, comment: '' });
            fetchFeedbacks();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit feedback');
        }
    };

    if (!event) return null;

    return (
        <div className="animate-fade">
            <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ marginBottom: '2rem' }}>
                <ArrowLeft size={18} /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem' }}>
                {/* Left Side: Event Info */}
                <div>
                    <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{event.title}</h1>
                        
                        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.6rem', borderRadius: '10px' }}>
                                    <Calendar className="text-primary" size={20} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date</p>
                                    <p style={{ fontWeight: 600 }}>{new Date(event.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ background: 'rgba(6, 182, 212, 0.1)', padding: '0.6rem', borderRadius: '10px' }}>
                                    <Clock className="text-secondary" size={20} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Time</p>
                                    <p style={{ fontWeight: 600 }}>{event.time}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '0.6rem', borderRadius: '10px' }}>
                                    <MapPin className="text-accent" size={20} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Venue</p>
                                    <p style={{ fontWeight: 600 }}>{event.venue}</p>
                                </div>
                            </div>
                        </div>

                        <h3 style={{ marginBottom: '1rem' }}>Description</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            {event.description}
                        </p>
                    </div>

                    {/* Feedback Section */}
                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Event Reviews</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {feedbacks.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to share your experience!</p>
                            ) : (
                                feedbacks.map((fb, i) => (
                                    <div key={i} style={{ paddingBottom: '1.5rem', borderBottom: i !== feedbacks.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <p style={{ fontWeight: 600 }}>{fb.student.name}</p>
                                            <div style={{ display: 'flex', gap: '0.2rem', color: '#f59e0b' }}>
                                                {[...Array(fb.rating)].map((_, j) => <Star key={j} size={14} fill="#f59e0b" />)}
                                            </div>
                                        </div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{fb.comment}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side: Actions & Feedback Form */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Leave Feedback</h3>
                        <form onSubmit={handleFeedbackSubmit}>
                            <div className="form-group">
                                <label>Rating</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {[1, 2, 3, 4, 5].map((num) => (
                                        <button 
                                            key={num}
                                            type="button"
                                            onClick={() => setNewFeedback({...newFeedback, rating: num})}
                                            style={{ background: newFeedback.rating >= num ? 'rgba(245, 158, 11, 0.2)' : 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: newFeedback.rating >= num ? '#f59e0b' : 'var(--text-muted)', width: '40px', height: '40px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            {num}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Comment</label>
                                <textarea 
                                    className="input-control" 
                                    rows="4" 
                                    placeholder="Tell us what you liked..."
                                    required
                                    value={newFeedback.comment}
                                    onChange={(e) => setNewFeedback({...newFeedback, comment: e.target.value})}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                <Send size={18} /> Submit Review
                            </button>
                        </form>
                    </div>

                    <div className="glass-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(6, 182, 212, 0.1))' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Organizer</p>
                        <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{event.organizer.name}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{event.organizer.email}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
