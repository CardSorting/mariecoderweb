import React from 'react';
import { Mascot } from './Mascot';
import heroSplash from '../assets/hero_splash.png';

export const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '120px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background elements */}
            <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '100%',
                height: '100%',
                backgroundImage: `url(${heroSplash})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.15,
                zIndex: -1,
                filter: 'blur(40px) saturate(1.2)'
            }} />

            <div className="container">
                <div className="animate-float" style={{ marginBottom: '40px' }}>
                    <Mascot style={{ width: '180px', height: '180px', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.1))' }} />
                </div>
                <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', marginBottom: '24px' }}>
                    Code with <span style={{ color: 'var(--primary)' }}>Intent</span>, Build with <span style={{ color: 'var(--secondary)' }}>Joy</span>
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-muted)',
                    maxWidth: '700px',
                    margin: '0 auto 40px',
                }}>
                    MarieCoder is a premium, mindful AI coding partner for VS Code.
                    Inspired by the KonMari philosophy, we help you cultivate code that sparks joy.
                </p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <a href="https://marketplace.visualstudio.com/items?itemName=marie.mariecoder" target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 40px' }}>
                        Install Extension
                    </a>
                    <a href="#philosophy" className="glass-card" style={{
                        padding: '16px 40px',
                        textDecoration: 'none',
                        color: 'var(--text-main)',
                        fontWeight: 600,
                        fontFamily: 'Outfit'
                    }}>
                        Learn Philosophy
                    </a>
                </div>
            </div>
        </section>
    );
};
