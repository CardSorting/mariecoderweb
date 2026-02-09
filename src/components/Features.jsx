import React from 'react';

const BentoCard = ({ title, description, badge, emoji, gridArea, color }) => (
    <div className="glass-card glow-card reveal" style={{
        gridArea,
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '240px'
    }}>
        <div>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '20px'
            }}>
                <div style={{
                    fontSize: '2.5rem',
                    filter: `drop-shadow(0 0 10px ${color})`
                }}>{emoji}</div>
                <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    color: 'var(--primary)',
                    background: 'rgba(161, 196, 253, 0.1)',
                    padding: '4px 10px',
                    borderRadius: '20px'
                }}>{badge}</span>
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{description}</p>
        </div>
    </div>
);

export const Features = () => {
    return (
        <section id="features" style={{ backgroundColor: 'rgba(161, 196, 253, 0.02)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Architectural Mastery</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                        Sophisticated tools for developers who treat their codebase like a garden.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateAreas: `
                        "a a b"
                        "c d b"
                        "c e e"
                    `,
                    gridTemplateColumns: '1fr 1fr 1.2fr',
                    gap: '24px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <BentoCard
                        gridArea="a"
                        emoji="👻"
                        color="rgba(161, 196, 253, 0.4)"
                        badge="Real-time"
                        title="Ghost Text Previews"
                        description="Experience AI suggestions before they land on disk. Italicized previews with live sync status let you audit the intent in real-time."
                    />
                    <BentoCard
                        gridArea="b"
                        emoji="⚓"
                        color="rgba(251, 194, 235, 0.4)"
                        badge="Strategic"
                        title="Anchored Memory"
                        description="Context that survives. Marie 'pins' critical code snippets, architectural decisions, and symbol definitions into a permanent strategic memory that grounds every future session."
                    />
                    <BentoCard
                        gridArea="c"
                        emoji="🌳"
                        color="rgba(254, 243, 199, 0.4)"
                        badge="Autonomous"
                        title="Structural Refactoring"
                        description="Moving symbols? Repairing imports? Marie handles workspace-wide semantic edits with Sovereign Recovery protocols that ensure integrity."
                    />
                    <BentoCard
                        gridArea="d"
                        emoji="⚡"
                        color="rgba(161, 196, 253, 0.3)"
                        badge="Performant"
                        title="Ultra-fast Inference"
                        description="Native support for Cerebras Cloud and Llama 3 70B for near-instant execution of complex rituals."
                    />
                    <BentoCard
                        gridArea="e"
                        emoji="🩹"
                        color="rgba(251, 194, 235, 0.3)"
                        badge="Resilient"
                        title="Sovereign Recovery"
                        description="When logic breaks, Marie doesn't spiral. She pauses, diagnoses action failures, and falls back to surgical simulation passes."
                    />
                </div>
            </div>
        </section>
    );
};
