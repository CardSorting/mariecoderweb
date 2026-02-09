import React from 'react';

const Milestone = ({ version, date, title, desc }) => (
    <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', position: 'relative' }}>
        <div style={{
            width: '120px',
            textAlign: 'right',
            flexShrink: 0,
            paddingTop: '4px'
        }}>
            <div style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-main)', fontFamily: 'Outfit' }}>{version}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>{date}</div>
        </div>
        <div style={{
            width: '4px',
            background: 'linear-gradient(180deg, var(--primary), var(--secondary))',
            borderRadius: '2px',
            position: 'relative'
        }}>
            <div style={{
                position: 'absolute', top: '8px', left: '-6px',
                width: '16px', height: '16px', borderRadius: '50%',
                backgroundColor: 'var(--bg-color)', border: '4px solid var(--primary)'
            }} />
        </div>
        <div className="reveal">
            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', maxWidth: '500px' }}>{desc}</p>
        </div>
    </div>
);

export const History = () => {
    return (
        <section id="history" style={{ padding: '120px 0', backgroundColor: 'var(--bg-color)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div style={{ textAlign: 'center', marginBottom: '100px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>History of Growth</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                        The evolution of the most mindful AI in the garden.
                    </p>
                </div>

                <div style={{ position: 'relative', marginLeft: '50px' }}>
                    <Milestone
                        version="v2.1.0"
                        date="Feb 2026"
                        title="The Intimate Bloom"
                        desc="Introduction of Marie's Heartbeat, Strategic Memory visualization, and the complete Knowledge Base Library."
                    />
                    <Milestone
                        version="v2.0.0"
                        date="Jan 2026"
                        title="Joy Zoning Protocol"
                        desc="The core architectural breakthrough. Rigid enforcement of Joyful, Infrastructure, and Plumbing boundaries."
                    />
                    <Milestone
                        version="v1.0.0"
                        date="Dec 2025"
                        title="The Sprout"
                        desc="The initial release. Basic KonMari heuristics applied to code quality and automated tidying."
                    />
                </div>
            </div>
        </section>
    );
};
