import React from 'react';

const Step = ({ number, title, content }) => (
    <div style={{ display: 'flex', gap: '30px', marginBottom: '60px', alignItems: 'flex-start' }}>
        <div style={{
            fontSize: '1.2rem',
            fontFamily: 'Outfit',
            fontWeight: 700,
            color: 'var(--primary)',
            background: 'rgba(161, 196, 253, 0.1)',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            flexShrink: 0
        }}>
            {number}
        </div>
        <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>{title}</h3>
            <div style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7' }}>
                {content}
            </div>
        </div>
    </div>
);

export const Installation = () => {
    return (
        <section id="getting-started" style={{ padding: '120px 0', backgroundColor: 'var(--bg-color)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Planting the Seeds</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                        Getting started with MarieCoder is a simple three-step ritual.
                    </p>
                </div>

                <div className="reveal">
                    <Step
                        number="01"
                        title="Install from Marketplace"
                        content={
                            <>
                                Search for <span className="poetic-highlight">MarieCoder</span> in the VS Code Extensions view or visit the <a href="https://marketplace.visualstudio.com" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Visual Studio Marketplace</a>.
                            </>
                        }
                    />
                    <Step
                        number="02"
                        title="Configure Your Garden"
                        content={
                            <>
                                Open the MarieCoder settings and provide your AI provider keys (Anthropic, OpenRouter, or Cerebras). Marie respects your privacy; all keys are stored safely in the VS Code Secrets storage.
                            </>
                        }
                    />
                    <Step
                        number="03"
                        title="Start Your First Ritual"
                        content={
                            <>
                                Open the sidebar, say "Hello, Marie," and let her know what you'd like to build. She'll begin with a <strong>Strategic Planning Ritual</strong> to ensure your journey starts with intent.
                            </>
                        }
                    />
                </div>
            </div>
        </section>
    );
};
