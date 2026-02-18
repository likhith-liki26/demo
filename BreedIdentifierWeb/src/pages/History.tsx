import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const History: React.FC = () => {
    const navigate = useNavigate();

    // Mock data for now
    const mockHistory = [
        { id: 1, breed: 'Ongole', date: '2023-10-24', confidence: 0.92 },
        { id: 2, breed: 'Harayana', date: '2023-10-23', confidence: 0.88 },
        { id: 3, breed: 'Kankrej', date: '2023-10-22', confidence: 0.95 },
    ];

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
            <button
                onClick={() => navigate('/')}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#aaa',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '20px',
                    padding: '0'
                }}
            >
                <ArrowLeft size={20} />
                Back to Home
            </button>

            <h1 style={{ marginBottom: '30px' }}>Scan History</h1>

            <div className="history-grid" style={{ display: 'grid', gap: '15px' }}>
                {mockHistory.map(item => (
                    <div key={item.id} className="card" style={{
                        margin: '0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h3 style={{ margin: '0 0 5px 0', fontSize: '1.2rem' }}>{item.breed}</h3>
                            <p style={{ margin: '0', color: '#888', fontSize: '0.9rem' }}>{item.date}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{
                                background: 'rgba(78, 205, 196, 0.2)',
                                color: '#4ECDC4',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                fontSize: '0.9rem',
                                fontWeight: 'bold'
                            }}>
                                {(item.confidence * 100).toFixed(0)}%
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default History;
