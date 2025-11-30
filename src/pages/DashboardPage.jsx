import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) return <div className="loading">Loading...</div>;

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="dashboard-container fade-in">
            <div className="card">
                <h2>Dashboard</h2>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    Welcome back! Here's your account information.
                </p>

                <div className="info-grid">
                    <div className="info-item">
                        <div className="info-label">Full Name</div>
                        <div className="info-value">{user.full_name}</div>
                    </div>

                    <div className="info-item">
                        <div className="info-label">Email Address</div>
                        <div className="info-value">{user.email}</div>
                    </div>

                    <div className="info-item">
                        <div className="info-label">Phone Number</div>
                        <div className="info-value">{user.phone}</div>
                    </div>

                    <div className="info-item">
                        <div className="info-label">Member Since</div>
                        <div className="info-value">{formatDate(user.created_at)}</div>
                    </div>
                </div>

                <button onClick={handleLogout} className="danger" style={{ width: '100%', marginTop: '2rem' }}>
                    Logout
                </button>
            </div>
        </div>
    );
};

export default DashboardPage;
