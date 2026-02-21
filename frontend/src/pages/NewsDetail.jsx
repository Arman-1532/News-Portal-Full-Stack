import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const NewsDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [news, setNews] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [commentError, setCommentError] = useState('');

    useEffect(() => {
        const fetchNewsAndComments = async () => {
            try {
                const [newsRes, commentsRes] = await Promise.all([
                    api.get(`/news/${id}`),
                    api.get(`/news/${id}/comments`)
                ]);
                setNews(newsRes.data);
                setComments(commentsRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchNewsAndComments();
    }, [id]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        setCommentError('');
        try {
            const res = await api.post(`/news/${id}/comments`, { content: newComment });
            setComments([...comments, res.data]);
            setNewComment('');
        } catch (err) {
            setCommentError(err.response?.data?.message || 'Error posting comment');
        }
    };

    if (loading) return <div className="content">Loading...</div>;
    if (!news) return <div className="content">News not found</div>;

    return (
        <div className="news-detail-page">
            <Link to="/" className="back-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                Back to Articles
            </Link>

            <header style={{ marginBottom: '3rem' }}>
                <span className="category">{news.category}</span>
                <h1>{news.title}</h1>
                <div className="author-date">
                    By <strong style={{ color: 'var(--primary)' }}>{news.author?.name || 'Anonymous'}</strong> &nbsp;&bull;&nbsp; {new Date(news.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
            </header>

            {news.image && <img src={news.image} alt={news.title} className="detail-image" />}

            <div className="news-content">
                {news.content.split('\n').map((paragraph, index) => (
                    <p key={index} style={{ marginBottom: '1.5rem' }}>{paragraph}</p>
                ))}
            </div>

            <div className="comments-section">
                <h3>Discussion ({comments.length})</h3>

                {user ? (
                    <form onSubmit={handleCommentSubmit} className="comment-form" style={{ marginBottom: '3rem', background: 'var(--card-solid)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                        <div className="form-group">
                            <label style={{ marginBottom: '0.5rem', display: 'block' }}>Add a comment</label>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="What are your thoughts on this?"
                                rows="4"
                                required
                            ></textarea>
                        </div>
                        {commentError && <p className="error-text" style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>{commentError}</p>}
                        <div style={{ textAlign: 'right', marginTop: '1rem' }}>
                            <button type="submit">Post Comment</button>
                        </div>
                    </form>
                ) : (
                    <div className="login-prompt" style={{ marginBottom: '3rem', textAlign: 'center', padding: '3rem 2rem', background: 'var(--card-solid)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}>
                        <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem', marginTop: 0 }}>Join the Discussion</h4>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Log in or create an account to share your thoughts.</p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <Link to="/login" style={{ padding: '0.75rem 2rem', background: 'var(--primary)', color: 'white', textDecoration: 'none', borderRadius: 'var(--radius-pill)', fontWeight: '600' }}>Log In</Link>
                            <Link to="/register" style={{ padding: '0.75rem 2rem', background: '#f1f5f9', color: 'var(--text-main)', textDecoration: 'none', borderRadius: 'var(--radius-pill)', fontWeight: '600' }}>Register</Link>
                        </div>
                    </div>
                )}

                <div className="comments-list">
                    {comments.length > 0 ? comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                            <div className="comment-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--gradient-main)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                        {comment.user?.name ? comment.user.name.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                    <div>
                                        <strong style={{ display: 'block', lineHeight: 1 }}>{comment.user?.name || 'User'}</strong>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(comment.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="comment-body" style={{ marginTop: '1rem', color: '#475569', fontSize: '1.1rem' }}>{comment.content}</div>
                        </div>
                    )) : (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)', background: 'var(--bg)', borderRadius: 'var(--radius-lg)' }}>
                            <p style={{ fontSize: '1.1rem' }}>No comments yet. Be the first to start the conversation!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewsDetail;
