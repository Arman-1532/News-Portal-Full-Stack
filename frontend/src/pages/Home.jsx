import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await api.get('/news');
                setNews(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchNews();
    }, []);

    return (
        <div className="home-page">
            <div style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>

            </div>

            <div className="news-grid">
                {news.map((item) => (
                    <Link to={`/news/${item.id}`} key={item.id} className="news-card">
                        {item.image ? (
                            <img src={item.image} alt={item.title} />
                        ) : (
                            <div style={{ width: '100%', height: '240px', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>News Portal</div>
                        )}
                        <div className="card-body">
                            <span className="category">{item.category}</span>
                            <h2>{item.title}</h2>
                            <p>{item.content.substring(0, 110)}...</p>
                        </div>
                        <div className="author">
                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gradient-main)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                {item.author?.name ? item.author.name.charAt(0).toUpperCase() : 'A'}
                            </div>
                            <span>By {item.author?.name || 'Anonymous'}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
