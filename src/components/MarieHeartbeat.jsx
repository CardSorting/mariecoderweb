import React, { useState, useEffect } from 'react';

export const MarieHeartbeat = () => {
    const [status, setStatus] = useState('Marie is idle');
    const [phase, setPhase] = useState(0);

    const statuses = [
        'Marie is idle',
        'Marie is thinking...',
        'Marie is listening to your code',
        'Marie is reflecting on joy',
        'Marie is anchoring memory'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setPhase(p => (p + 1) % statuses.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        setStatus(statuses[phase]);
    }, [phase]);

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 2000,
            pointerEvents: 'none'
        }}>
            <div className="glass-card animate-pulse-glow" style={{
                padding: '12px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                pointerEvents: 'auto',
                cursor: 'default'
            }}>
                <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: phase === 0 ? 'var(--text-muted)' : 'var(--primary)',
                    boxShadow: phase === 0 ? 'none' : '0 0 10px var(--primary)',
                    transition: 'all 0.5s ease'
                }} />
                <span style={{
                    fontFamily: 'Outfit',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--text-main)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase'
                }}>
                    {status}
                </span>
            </div>
        </div>
    );
};
