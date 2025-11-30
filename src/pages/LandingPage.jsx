import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="landing-container fade-in">
            <h1>Welcome to SecureAuth</h1>
            <p className="landing-subtitle">Modern Authentication System with End-to-End Security</p>
            <div className="button-group">
                <Link to="/login">
                    <button className="primary">Login</button>
                </Link>
                <Link to="/register">
                    <button className="secondary">Create Account</button>
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;
