import React, { useState } from 'react';

export const JoyCalculator = () => {
    const [age, setAge] = useState(30);
    const [complexity, setComplexity] = useState(5);
    const [tidied, setTidied] = useState(1);

    const calculateJoy = () => {
        // Simple heuristic for demo
        // High complexity lowers joy
        // Age > 90 lowers joy (sentimental)
        // More tidying increases joy
        let score = 100;
        score -= complexity * 5;
        if (age > 90) score -= (age - 90) * 0.2;
        score += tidied * 10;
        return Math.max(0, Math.min(100, Math.round(score)));
    };

    const joyScore = calculateJoy();
    const getStatus = (score) => {
        if (score >= 90) return { label: 'RADIANTS', color: 'var(--primary)', emoji: '✨' };
        if (score >= 70) return { label: 'FUNCTIONAL', color: 'var(--text-main)', emoji: '🌱' };
        if (score >= 50) return { label: 'CLUTTERED', color: 'var(--secondary)', emoji: '🧹' };
        return { label: 'HEAVY', color: '#ff6b6b', emoji: '🪨' };
    };

    const status = getStatus(joyScore);

    return (
        <section id="tidying-station" style={{ padding: '120px 0', backgroundColor: 'rgba(161, 196, 253, 0.02)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>The Tidying Station</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                        Simulate the "Heartbeat" of a file and discover its Joy Score.
                    </p>
                </div>

                <div className="glass-card" style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    overflow: 'hidden'
                }}>
                    {/* Inputs */}
                    <div style={{ padding: '60px', borderRight: '1px solid var(--glass-border)' }}>
                        <div style={{ marginBottom: '40px' }}>
                            <label style={{ display: 'block', marginBottom: '16px', fontWeight: 600 }}>File Age (Days): {age}</label>
                            <input
                                type="range" min="1" max="365" value={age}
                                onChange={(e) => setAge(parseInt(e.target.value))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        </div>
                        <div style={{ marginBottom: '40px' }}>
                            <label style={{ display: 'block', marginBottom: '16px', fontWeight: 600 }}>Cyclomatic Complexity: {complexity}</label>
                            <input
                                type="range" min="1" max="25" value={complexity}
                                onChange={(e) => setComplexity(parseInt(e.target.value))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        </div>
                        <div style={{ marginBottom: '0' }}>
                            <label style={{ display: 'block', marginBottom: '16px', fontWeight: 600 }}>Tidying Rituals Performed: {tidied}</label>
                            <input
                                type="range" min="0" max="5" value={tidied}
                                onChange={(e) => setTidied(parseInt(e.target.value))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        </div>
                    </div>

                    {/* Result */}
                    <div style={{
                        padding: '60px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        background: 'rgba(161, 196, 253, 0.05)'
                    }}>
                        <div style={{
                            fontSize: '6rem',
                            fontWeight: 800,
                            color: status.color,
                            marginBottom: '10px',
                            fontFamily: 'Outfit',
                            letterSpacing: '-0.05em'
                        }}>
                            {joyScore}
                        </div>
                        <div style={{
                            fontSize: '1.2rem',
                            fontWeight: 700,
                            color: status.color,
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            marginBottom: '32px'
                        }}>
                            {status.emoji} {status.label}
                        </div>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                            {joyScore >= 90 ? "This file sparks immense joy. It serves as an architectural anchor for the rest of the garden." :
                                joyScore >= 50 ? "This file is functional but beginning to accumulate debris. A Gratitude Ritual is recommended." :
                                    "This file is heavy. It might be time to release it back to the compost pile with thanks."}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
