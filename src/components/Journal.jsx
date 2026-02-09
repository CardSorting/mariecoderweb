import React from 'react';

const JournalEntry = ({ date, title, content, author }) => (
    <div className="glass-card reveal" style={{ padding: '40px', marginBottom: '40px' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {date} — {author}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontStyle: 'italic' }}>
            "{content}"
        </p>
    </div>
);

export const Journal = () => {
    return (
        <section id="journal" style={{ padding: '120px 0' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Reflections from the Garden</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                        Intimate accounts of growth, tidying, and architectural relief.
                    </p>
                </div>

                <div className="reveal">
                    <JournalEntry
                        date="Feb 02, 2026"
                        author="Chief Architect"
                        title="The Day I Composted 1,000 Lines"
                        content="I was terrified of deleting the legacy middleware. Marie sat with me, scored each file, and we performed the Gratitude Ritual together. 1,240 lines were released. The garden has never felt lighter."
                    />
                    <JournalEntry
                        date="Jan 15, 2026"
                        author="Frontend Lead"
                        title="Living with the Ghost"
                        content="Marie's Ghost Text previews have changed how I think. I'm no longer 'writing' in the traditional sense; I'm orchestrating intent. The live sync keeps me grounded."
                    />
                </div>
            </div>
        </section>
    );
};
