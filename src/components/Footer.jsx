import React from 'react';
import { Link } from 'react-router-dom';
import { Mascot } from './Mascot';

export const Footer = () => {
    return (
        <footer style={{
            padding: '100px 0 60px',
            borderTop: '1px solid var(--glass-border)',
            background: 'var(--bg-color)',
            position: 'relative'
        }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '60px'
                }}>
                    <div style={{ flex: '1', minWidth: '250px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                            <Mascot style={{ width: '48px', height: '48px' }} />
                            <h4 style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.5rem' }}>MarieCoder</h4>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '300px', lineHeight: '1.7' }}>
                            Built with love and intent for developers who treat their craft with mindfulness.
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap' }}>
                        <div>
                            <h5 style={{ marginBottom: '24px', fontFamily: 'Outfit', fontSize: '1.1rem' }}>Library</h5>
                            <ul style={{ listStyle: 'none', padding: 0, fontSize: '1rem', color: 'var(--text-muted)' }}>
                                <li style={{ marginBottom: '12px' }}><Link to="/docs/readme" style={{ color: 'inherit', textDecoration: 'none' }}>Documentation</Link></li>
                                <li style={{ marginBottom: '12px' }}><Link to="/docs/architecture" style={{ color: 'inherit', textDecoration: 'none' }}>Architecture</Link></li>
                                <li style={{ marginBottom: '12px' }}><Link to="/docs/tools" style={{ color: 'inherit', textDecoration: 'none' }}>Tools Guide</Link></li>
                                <li style={{ marginBottom: '12px' }}><Link to="/manifesto" style={{ color: 'inherit', textDecoration: 'none' }}>The Manifesto</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h5 style={{ marginBottom: '24px', fontFamily: 'Outfit', fontSize: '1.1rem' }}>Garden</h5>
                            <ul style={{ listStyle: 'none', padding: 0, fontSize: '1rem', color: 'var(--text-muted)' }}>
                                <li style={{ marginBottom: '12px' }}><a href="https://github.com/bozoegg/MarieCoder" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub Repository</a></li>
                                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Discord Support</a></li>
                                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Mindful Roadmap</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div style={{
                    marginTop: '100px',
                    paddingTop: '40px',
                    borderTop: '1px solid var(--glass-border)',
                    textAlign: 'center',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.05em'
                }}>
                    &copy; {new Date().getFullYear()} MARIECODER AI. BEYOND OUTPUT, TOWARDS INTENT. ✨🌸
                </div>
            </div>
        </footer>
    );
};
