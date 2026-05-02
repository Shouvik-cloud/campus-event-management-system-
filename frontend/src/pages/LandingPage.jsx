import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Award, Shield } from 'lucide-react';

const LandingPage = () => {
    const features = [
        { icon: <CheckCircle className="text-primary" />, title: "Easy Registration", desc: "Sign up for campus events with just a single click." },
        { icon: <Users className="text-secondary" />, title: "Role-Based Access", desc: "Separate panels for Students, Organizers, and Admins." },
        { icon: <Award className="text-accent" />, title: "Attendance Tracking", desc: "Organizers can mark attendance and track participation." },
        { icon: <Shield className="text-primary" />, title: "Admin Moderation", desc: "Every event is reviewed by admins for quality control." }
    ];

    return (
        <div className="animate-fade">
            {/* Hero Section */}
            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', minHeight: '70vh', marginBottom: '6rem' }}>
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Elevate Your <br /> 
                        <span style={{ background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Campus Experience</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '500px' }}>
                        The ultimate destination for discovering, organizing, and managing campus events. Professional, seamless, and built for students.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Get Started</Link>
                        <Link to="/login" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>View Events</Link>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{ position: 'relative' }}
                >
                    <div className="glass" style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <img src="/hero.png" alt="Campus Life" style={{ width: '100%', display: 'block' }} />
                    </div>
                    {/* Decorative elements */}
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--primary)', filter: 'blur(80px)', zIndex: -1 }}></div>
                    <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '150px', height: '150px', background: 'var(--secondary)', filter: 'blur(100px)', zIndex: -1 }}></div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Choose <span className="text-primary">CEMS</span>?</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Everything you need to manage events effectively.</p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                    {features.map((f, i) => (
                        <motion.div 
                            key={i}
                            whileHover={{ y: -10 }}
                            className="glass-card"
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{f.icon}</div>
                            <h3 style={{ marginBottom: '1rem' }}>{f.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
