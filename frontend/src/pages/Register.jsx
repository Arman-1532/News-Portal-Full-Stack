import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', formData);
            login(res.data.token);
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
            <div className="auth-container" style={{ width: '100%', margin: '0 1rem', maxWidth: '520px' }}>
                <h2>Create Account</h2>
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', marginTop: '-1.5rem' }}>Join the NewsPortal community today</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder=" " value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder=" " value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder=" " value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required minLength="6" />
                    </div>
                    <div className="form-group">
                        <label>Account Type</label>
                        <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} required>
                            <option value="user">Reader (Can comment & read)</option>
                            <option value="editor">Editor (Can publish articles)</option>
                        </select>
                    </div>
                    <button type="submit" style={{ marginTop: '1rem', width: '100%' }}>Create My Account &rarr;</button>
                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '1rem' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Log in here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
