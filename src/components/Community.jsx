import React from 'react';

export const Community = () => {
    return (
        <section id="community" style={{ padding: '100px 0', background: 'linear-gradient(180deg, transparent, rgba(161, 196, 253, 0.05))' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <div className="glass-card animate-pulse-glow" style={{ padding: '80px', maxWidth: '900px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Join the Garden</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                        MarieCoder is an open-source living entity. Join our community to share your gratitude entries, contribute code, or suggest new rituals.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="https://github.com/bozoegg/MarieCoder" target="_blank" rel="noreferrer" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>GitHub Repository</span>
                        </a>
                        <a href="#" className="glass-card" style={{ padding: '14px 36px', textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '1rem', fontFamily: 'Outfit' }}>
                            Discord Community
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
