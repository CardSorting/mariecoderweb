import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mascot } from './Mascot';

export const Navbar = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: scrolled ? '70px' : '90px',
                display: 'flex',
                alignItems: 'center',
                zIndex: 1000,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                background: scrolled ? 'var(--glass-bg)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
                padding: '0 24px'
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                        <Mascot style={{ width: scrolled ? '32px' : '40px', height: scrolled ? '32px' : '40px', transition: 'all 0.4s' }} />
                        <span style={{
                            fontFamily: 'Outfit',
                            fontWeight: 700,
                            fontSize: scrolled ? '1.2rem' : '1.5rem',
                            color: 'var(--text-main)',
                            letterSpacing: '-0.02em',
                            transition: 'all 0.4s'
                        }}>
                            MarieCoder
                        </span>
                    </Link>

                    <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                        <Link to="/manifesto" style={{
                            textDecoration: 'none',
                            color: location.pathname === '/manifesto' ? 'var(--primary)' : 'var(--text-main)',
                            fontWeight: 600,
                            fontSize: '0.95rem'
                        }}>Manifesto</Link>
                        <Link to="/docs" style={{
                            textDecoration: 'none',
                            color: location.pathname.startsWith('/docs') ? 'var(--primary)' : 'var(--text-main)',
                            fontWeight: 600,
                            fontSize: '0.95rem'
                        }}>Docs</Link>
                        <Link to="/pitch" style={{
                            textDecoration: 'none',
                            color: location.pathname === '/pitch' ? 'var(--primary)' : 'var(--text-main)',
                            fontWeight: 600,
                            fontSize: '0.95rem'
                        }}>Pitch</Link>
                        {isHome && (
                            <>
                                <a href="#philosophy" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem' }}>Philosophy</a>
                                <a href="#features" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem' }}>Features</a>
                            </>
                        )}
                        <a
                            href="https://marketplace.visualstudio.com/items?itemName=marie.mariecoder"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                            style={{ padding: scrolled ? '8px 20px' : '10px 24px', fontSize: '0.9rem' }}
                        >
                            Get Extension
                        </a>
                    </div>
                </div>
            </nav>

            {/* Quick Install FAB */}
            <div style={{
                position: 'fixed',
                bottom: '100px',
                right: scrolled ? '30px' : '-100px',
                zIndex: 1500,
                transition: 'right 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                pointerEvents: scrolled ? 'auto' : 'none'
            }}>
                <a
                    href="https://marketplace.visualstudio.com/items?itemName=marie.mariecoder"
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card animate-pulse-glow"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 24px',
                        textDecoration: 'none',
                        color: 'var(--text-main)',
                        fontWeight: 700,
                        fontFamily: 'Outfit',
                        fontSize: '0.9rem',
                        boxShadow: 'var(--shadow-lg)',
                        border: '1px solid var(--primary)'
                    }}
                >
                    <span style={{ fontSize: '1.2rem' }}>✨</span>
                    <span>Quick Install</span>
                </a>
            </div>
        </>
    );
};
