import { useAuth } from '../context/AuthContext';
import StudentDashboard from '../components/dashboards/StudentDashboard';
import OrganizerDashboard from '../components/dashboards/OrganizerDashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';

const Dashboard = () => {
    const { user } = useAuth();

    if (!user) return null;

    const renderDashboard = () => {
        switch (user.role) {
            case 'student':
                return <StudentDashboard />;
            case 'organizer':
                return <OrganizerDashboard />;
            case 'admin':
                return <AdminDashboard />;
            default:
                return <div>Invalid Role</div>;
        }
    };

    return (
        <div className="animate-fade">
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                    Welcome, <span className="text-primary">{user.name}</span>
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>
                    You are logged in as <span style={{ textTransform: 'capitalize', color: 'var(--text-main)', fontWeight: 600 }}>{user.role}</span>
                </p>
            </header>
            {renderDashboard()}
        </div>
    );
};

export default Dashboard;
