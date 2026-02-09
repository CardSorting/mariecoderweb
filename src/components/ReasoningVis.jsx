import React, { useState, useEffect, useRef } from 'react';
import './ReasoningVis.css';

export const ReasoningVis = ({ thought, isThinking, autoExpand = true }) => {
    const [isExpanded, setIsExpanded] = useState(autoExpand);
    const contentRef = useRef(null);

    // Auto-scroll to bottom while streaming
    useEffect(() => {
        if (isThinking && contentRef.current && isExpanded) {
            const scrollContainer = contentRef.current.parentElement;
            if (scrollContainer) {
                scrollContainer.scrollTop = scrollContainer.scrollHeight;
            }
        }
    }, [thought, isThinking, isExpanded]);

    // Expand when thinking starts
    useEffect(() => {
        if (isThinking) {
            setIsExpanded(true);
        }
    }, [isThinking]);

    return (
        <div className={`reasoning-vis ${isThinking ? 'streaming' : ''}`}>
            <div
                className="reasoning-header"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="reasoning-header-left">
                    <span className="reasoning-icon">🧠</span>
                    <span>System 2 Reasoning</span>
                    {isThinking && <span className="streaming-dot" />}
                </div>
                <div className="reasoning-header-right">
                    <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>▼</span>
                </div>
            </div>

            <div className={`reasoning-content ${isExpanded ? 'expanded' : ''}`}>
                <div ref={contentRef} className="reasoning-text">
                    {thought}
                    {isThinking && <span className="reasoning-cursor" />}
                </div>
            </div>
        </div>
    );
};
