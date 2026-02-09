import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { docs } from '../data/docs';

export const Docs = () => {
    const { id = 'readme' } = useParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredDocs, setFilteredDocs] = useState(docs);
    const activeDoc = docs.find(d => d.id === id) || docs[0];

    useEffect(() => {
        const term = searchTerm.toLowerCase();
        const filtered = docs.filter(d =>
            d.title.toLowerCase().includes(term) ||
            d.content.toLowerCase().includes(term)
        );
        setFilteredDocs(filtered);
    }, [searchTerm]);

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-color)',
            padding: '120px 24px 100px',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '60px', width: '100%' }}>
                {/* Sidebar */}
                <aside style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
                    <div style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', fontFamily: 'Outfit' }}>Library</h2>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="Search the garden..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    borderRadius: '12px',
                                    border: '1px solid var(--glass-border)',
                                    background: 'var(--glass-bg)',
                                    color: 'var(--text-main)',
                                    fontSize: '0.9rem',
                                    outline: 'none',
                                    fontFamily: 'Inter',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                            />
                        </div>
                    </div>
                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {filteredDocs.map(doc => (
                            <Link
                                key={doc.id}
                                to={`/docs/${doc.id}`}
                                style={{
                                    padding: '10px 16px',
                                    borderRadius: '10px',
                                    textDecoration: 'none',
                                    fontSize: '0.95rem',
                                    fontWeight: 500,
                                    color: doc.id === id ? 'var(--primary)' : 'var(--text-muted)',
                                    background: doc.id === id ? 'rgba(161, 196, 253, 0.1)' : 'transparent',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {doc.title}
                            </Link>
                        ))}
                        {filteredDocs.length === 0 && (
                            <p style={{ padding: '10px 16px', fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                No documents found.
                            </p>
                        )}
                    </nav>
                </aside>

                {/* Content */}
                <main className="glass-card reveal" style={{ padding: '60px', minHeight: '600px' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '40px' }}>{activeDoc.title}</h1>
                    <div style={{
                        color: 'var(--text-main)',
                        lineHeight: '1.8',
                        fontSize: '1.1rem',
                        whiteSpace: 'pre-wrap'
                    }}>
                        {activeDoc.content.split('\n').map((line, i) => {
                            if (line.startsWith('# ')) return <h1 key={i} style={{ marginTop: '40px' }}>{line.slice(2)}</h1>;
                            if (line.startsWith('## ')) return <h2 key={i} style={{ marginTop: '32px', marginBottom: '16px' }}>{line.slice(3)}</h2>;
                            if (line.startsWith('### ')) return <h3 key={i} style={{ marginTop: '24px' }}>{line.slice(4)}</h3>;
                            if (line.startsWith('- ')) return <li key={i} style={{ marginLeft: '20px', marginBottom: '8px' }}>{line.slice(2)}</li>;
                            if (line.startsWith('> ')) return <blockquote key={i}>{line.slice(2)}</blockquote>;
                            if (line.trim() === '') return <br key={i} />;
                            return <p key={i} style={{ marginBottom: '16px' }}>{line}</p>;
                        })}
                    </div>
                </main>
            </div>
        </div>
    );
};
