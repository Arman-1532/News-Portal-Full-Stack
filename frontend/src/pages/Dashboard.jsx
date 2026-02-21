import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard = () => {
    const { user, token } = useAuth();
    const [news, setNews] = useState([]);
    const [formData, setFormData] = useState({ title: '', content: '', category: '', image: '' });
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) navigate('/login');
        fetchMyNews();
    }, [token]);

    const fetchMyNews = async () => {
        try {
            const res = await api.get('/news');
            // In a real app, maybe filter by author on server or client
            setNews(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/news', formData);
            setFormData({ title: '', content: '', category: '', image: '' });
            fetchMyNews();
        } catch (err) {
            alert('Failed to create news');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.delete(`/news/${id}`);
                fetchMyNews();
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    return (
        <div className="dashboard" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem', fontSize: '3rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', margin: 0 }}>Welcome back, <strong style={{ color: 'var(--primary)' }}>{user?.name}</strong></p>
                </div>
            </div>

            {(user?.role === 'admin' || user?.role === 'editor') && (
                <section className="create-news" style={{ position: 'relative' }}>
                    <h3 style={{ borderBottom: '2px solid var(--border)', paddingBottom: '1rem' }}>Create New Article</h3>
                    <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
                        <div className="form-group">
                            <label>Article Title</label>
                            <input type="text" placeholder="Enter an engaging title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Article Content</label>
                            <textarea placeholder="Write your compelling story here..." rows="8" value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required></textarea>
                        </div>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Category</label>
                                <input type="text" placeholder="e.g. Technology, Politics" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Cover Image URL (Optional)</label>
                                <input type="text" placeholder="https://source.unsplash.com/..." value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
                            </div>
                        </div>
                        <div style={{ textAlign: 'right', marginTop: '2rem' }}>
                            <button type="submit" style={{ minWidth: '180px' }}>Publish Article &rarr;</button>
                        </div>
                    </form>
                </section>
            )}

            <section className="my-news">
                <h3 style={{ borderBottom: '2px solid var(--border)', paddingBottom: '1rem', marginBottom: '2rem' }}>Manage Articles</h3>
                {news.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)', background: 'var(--bg)', borderRadius: 'var(--radius-lg)' }}>
                        <p style={{ fontSize: '1.2rem' }}>No articles found.</p>
                    </div>
                ) : (
                    <div className="news-grid">
                        {news.map(item => (
                            <div key={item.id} className="news-card">
                                <Link to={`/news/${item.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    {item.image ? (
                                        <img src={item.image} alt={item.title} />
                                    ) : (
                                        <div style={{ width: '100%', height: '240px', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>News Portal</div>
                                    )}
                                    <div className="card-body">
                                        <span className="category">{item.category}</span>
                                        <h2>{item.title}</h2>
                                        <p>{item.content.substring(0, 80)}...</p>
                                    </div>
                                </Link>
                                {(user?.role === 'admin' || item.authorId === user?.id) && (
                                    <div className="author" style={{ justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.85rem' }}>Updated {new Date(item.updatedAt || item.createdAt).toLocaleDateString()}</span>
                                        <button onClick={() => handleDelete(item.id)} className="delete-btn">Delete</button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
