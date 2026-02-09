import React, { useState } from 'react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div
            className="glass-card"
            style={{
                marginBottom: '20px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
            }}
            onClick={() => setIsOpen(!isOpen)}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontSize: '1.2rem', margin: 0 }}>{question}</h4>
                <span style={{
                    fontSize: '1.5rem',
                    color: 'var(--primary)',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                }}>+</span>
            </div>
            {isOpen && (
                <div style={{
                    marginTop: '20px',
                    color: 'var(--text-muted)',
                    fontSize: '1rem',
                    lineHeight: '1.7',
                    animation: 'reveal 0.3s ease-out forwards'
                }}>
                    {answer}
                </div>
            )}
        </div>
    );
};

export const FAQ = () => {
    return (
        <section id="faq" style={{ padding: '120px 0' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '60px' }}>Curiosity & Clarity</h2>
                <div className="reveal">
                    <FAQItem
                        question="What is Joy Zoning?"
                        answer="Joy Zoning is MarieCoder's architectural philosophy. It partitions code into three zones: Joyful (Domain), Infrastructure (Adapters), and Plumbing (Mechanics). This prevents 'conceptual backflow' and keeps your core logic pure and readable."
                    />
                    <FAQItem
                        question="Does MarieCoder delete my code automatically?"
                        answer="Never. MarieCoder suggests 'Composting' (deleting) code that no longer sparks joy, but every destructive action requires your explicit approval. We trust version control, but we honor your authority as the human architect."
                    />
                    <FAQItem
                        question="Which AI providers are supported?"
                        answer="Currently, Marie supports Anthropic (Claude 3.5), OpenRouter (Llama 3, GPT-4), and Cerebras Cloud for ultra-high-speed inference tasks. You can switch between providers depending on the ritual's complexity."
                    />
                    <FAQItem
                        question="Is my code sentimentally safe?"
                        answer="Yes. Marie tracks the 'Sentimental' age of files. If a file hasn't been touched in 90 days, she treats it with extra care, asking you if it should be preserved, folded, or released with gratitude."
                    />
                </div>
            </div>
        </section>
    );
};
