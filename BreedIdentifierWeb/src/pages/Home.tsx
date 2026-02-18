import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, History, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: 'radial-gradient(circle at 50% 50%, #2a2a40 0%, #1a1a2e 100%)'
        }}>
            <header style={{ marginBottom: '60px', textAlign: 'center' }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '10px'
                }}>BreedID</h1>
                <p style={{ fontSize: '1.2rem', color: '#a0a0b0' }}>
                    AI-Powered Livestock Recognition
                </p>
            </header>

            <div className="action-grid" style={{
                display: 'grid',
                gap: '20px',
                width: '100%',
                maxWidth: '400px'
            }}>
                <button
                    onClick={() => navigate('/camera')}
                    style={{
                        padding: '20px',
                        fontSize: '1.2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        boxShadow: '0 10px 20px rgba(118, 75, 162, 0.4)'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Camera size={28} />
                        <span>Start Scan</span>
                    </div>
                    <ArrowRight size={20} />
                </button>

                <button
                    onClick={() => navigate('/history')}
                    style={{
                        padding: '20px',
                        fontSize: '1.1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ddd'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <History size={24} />
                        <span>View History</span>
                    </div>
                    <ArrowRight size={20} />
                </button>
            </div>

            <footer style={{ marginTop: 'auto', padding: '20px', color: '#666' }}>
                <p>© 2026 Bharat Pashudhan</p>
            </footer>
        </div>
    );
};

export default Home;
