import React from 'react';

const Pillar = ({ title, description, iconColor, emoji }) => (
    <div className="glass-card" style={{ padding: '40px', textAlign: 'left', flex: 1 }}>
        <div style={{
            fontSize: '2.5rem',
            marginBottom: '24px',
            opacity: 0.8
        }}>
            {emoji}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{description}</p>
    </div>
);

export const Philosophy = () => {
    return (
        <section id="philosophy" style={{ background: 'var(--bg-color)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>The Philosophy of Intent</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                        MarieCoder optimizes for long-term human comprehension, not short-term velocity.
                        We believe all code has a home.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
                    <Pillar
                        title="Defending the Joyful"
                        description="Joyful code is where humans think. We guard it fiercely from orchestration logic and environment awareness."
                        emoji="✨"
                    />
                    <Pillar
                        title="Honest Infrastructure"
                        description="Infrastructure must be boring, emotionally flat, and terminus for complexity. It exists so joyful code doesn't have to."
                        emoji="🏗️"
                    />
                    <Pillar
                        title="Respected Plumbing"
                        description="Mechanical execution is necessary but never romanticized. We treat primitives as machinery, not identity."
                        emoji="🔧"
                    />
                </div>

                <blockquote style={{ textAlign: 'center', border: 'none', padding: 0 }}>
                    "Clarity is the goal. Joy is the signal. Humans are the authority."
                </blockquote>
            </div>
        </section>
    );
};
