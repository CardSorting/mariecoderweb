import React from 'react';
import { Mascot } from '../components/Mascot';
import gardenMap from '../assets/garden_map.png';

const Statement = ({ children, delay = '0s', align = 'center' }) => (
    <div className="reveal" style={{ animationDelay: delay, marginBottom: '120px', textAlign: align }}>
        {children}
    </div>
);

const DetailCard = ({ title, subtitle, content, emoji, color }) => (
    <div className="glass-card glow-card" style={{ padding: '40px', textAlign: 'left', flex: 1, minWidth: '300px' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '20px', filter: `drop-shadow(0 0 10px ${color})` }}>{emoji}</div>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{subtitle}</p>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{content}</p>
    </div>
);

export const Manifesto = () => {
    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-color)',
            color: 'var(--text-main)',
            padding: '160px 24px 100px',
        }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                {/* Hero Section */}
                <Statement>
                    <Mascot style={{ width: '100px', height: '100px', marginBottom: '40px', opacity: 0.9 }} className="animate-float" />
                    <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', marginBottom: '24px', letterSpacing: '-0.04em' }}>
                        The <span className="poetic-highlight">Intimate</span> Manifesto
                    </h1>
                    <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                        A deep dive into the soul of MarieCoder—where code meets mindfulness and logic finds its home.
                    </p>
                </Statement>

                {/* The Garden Map Visualization */}
                <Statement delay="0.2s">
                    <h2 style={{ fontSize: '3rem', marginBottom: '60px' }}>The Map of Intent</h2>
                    <div className="glass-card" style={{ padding: '20px', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                        <img
                            src={gardenMap}
                            alt="Garden Map Visualization"
                            style={{
                                width: '100%',
                                height: 'auto',
                                borderRadius: '16px',
                                filter: 'brightness(1.1) contrast(1.05)'
                            }}
                        />
                        <div style={{ padding: '40px', textAlign: 'left' }}>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                                This visualization represents the **Downward Flow Law**. Joyful intent flows outward into Infrastructure, which then termintes into the mechanical precision of Plumbing.
                                <br /><br />
                                The core glowing nucleus is your **Domain**—the place where logic sparks joy.
                            </p>
                        </div>
                    </div>
                </Statement>

                {/* The Prime Directive */}
                <Statement delay="0.4s">
                    <blockquote style={{ border: 'none', padding: 0, fontSize: '2.8rem', textAlign: 'center', margin: '80px 0', color: 'var(--text-main)' }}>
                        "All code has a home.<br />
                        Code without a home becomes <span style={{ color: 'var(--secondary)' }}>clutter</span>."
                    </blockquote>
                </Statement>

                <div style={{ margin: '120px 0', height: '1px', background: 'linear-gradient(to right, transparent, var(--glass-border), transparent)' }} />

                {/* The Pulse of the Garden (Metrics) */}
                <Statement align="left" delay="0.6s">
                    <h2 style={{ fontSize: '3rem', marginBottom: '60px' }}>The Pulse of the Garden</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        <DetailCard
                            emoji="✨"
                            color="rgba(161, 196, 253, 0.4)"
                            title="The Joy Score"
                            subtitle="0-100 Heuristics"
                            content="Every file breathes a Joy Score. Radiant (90+) files stay in the Hall of Fame. Heavy (<50) files are treated with extra care, identified as candidates for composting or deep folding."
                        />
                        <DetailCard
                            emoji="🕰️"
                            color="rgba(251, 194, 235, 0.4)"
                            title="Sentimental Integrity"
                            subtitle="Intimate Aging"
                            content="Files over 90 days old are flagged as 'Sentimental.' We don't delete them immediately; we pause, reflect on their service, and ask: 'Does this still spark joy for the future?'"
                        />
                    </div>
                </Statement>

                {/* A Ritual Journey (Tasks) */}
                <Statement delay="0.8s">
                    <h2 style={{ fontSize: '3rem', marginBottom: '60px' }}>A Ritual Journey</h2>
                    <div style={{ position: 'relative', paddingLeft: '40px' }}>
                        {[
                            { step: "01", title: "Strategic Planning", detail: "Aligning intent before a single line is typed. We define the 'Passes' of evolution." },
                            { step: "02", title: "Sovereign Recovery", detail: "When failures occur, we don't blink-retry. We pause, diagnose, and fallback surgically." },
                            { step: "03", title: "Grateful Composting", detail: "Before discarding code, we document its contribution. We say 'Thank You' to the logic that served us." }
                        ].map((item, i) => (
                            <div key={i} style={{ marginBottom: '60px', position: 'relative' }}>
                                <div style={{
                                    position: 'absolute', left: '-60px', top: '0',
                                    fontSize: '1rem', fontFamily: 'Outfit', fontWeight: 700,
                                    color: 'var(--primary)', opacity: 0.5
                                }}>{item.step}</div>
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{item.detail}</p>
                            </div>
                        ))}
                    </div>
                </Statement>

                {/* Strategic Memory (Anchors) */}
                <Statement delay="1s">
                    <div className="glass-card animate-pulse-glow" style={{ padding: '80px', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '3rem', marginBottom: '30px' }}>Strategic Memory</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '60px', maxWidth: '700px', margin: '0 auto 60px' }}>
                            Marie doesn't just 'remember'—she anchors. Strategic context survives sessions by pinning essentials to her permanent consciousness.
                        </p>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            {['snippet', 'symbol', 'file_ref'].map(type => (
                                <span key={type} style={{
                                    padding: '10px 24px',
                                    borderRadius: '30px',
                                    border: '1px solid var(--primary)',
                                    color: 'var(--primary)',
                                    fontFamily: 'Outfit',
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}>
                                    {type}
                                </span>
                            ))}
                        </div>
                    </div>
                </Statement>

                {/* The Final Safeguard */}
                <Statement delay="1.2s">
                    <div style={{ textAlign: 'center', marginTop: '100px' }}>
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>The Final Safeguard</h2>
                        <p style={{ fontSize: '1.8rem', fontWeight: 500, marginBottom: '60px', lineHeight: '1.5' }}>
                            Clarity is the goal.<br />
                            Joy is the signal.<br />
                            Humans are the authority.
                        </p>
                        <a href="/" className="btn-primary" style={{ padding: '18px 48px', fontSize: '1.1rem' }}>Return to Garden</a>
                    </div>
                </Statement>
            </div>
        </div>
    );
};

export default Manifesto;
