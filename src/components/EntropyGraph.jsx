import React, { useEffect, useRef, useState } from 'react';

export const EntropyGraph = () => {
    const [isVisible, setIsVisible] = useState(false);
    const graphRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (graphRef.current) {
            observer.observe(graphRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // SVG Metrics
    const width = 600;
    const height = 300;
    const padding = 40;

    // Growth Curve (Standard Copilot - Exponential Entropy)
    const curve1 = `M ${padding} ${height - padding} Q ${width / 2} ${height - padding} ${width - padding} ${padding}`;

    // Flat Curve (Marie - Constant Entropy)
    const curve2 = `M ${padding} ${height - padding} L ${width - padding} ${height - padding - 50}`;

    return (
        <div className="entropy-graph-container" ref={graphRef}>
            <h3>The Sludge Curve</h3>
            <div className="graph-wrapper">
                <svg viewBox={`0 0 ${width} ${height}`} className="entropy-svg">
                    {/* Axes */}
                    <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#cbd5e1" strokeWidth="2" />
                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#cbd5e1" strokeWidth="2" />

                    {/* Labels */}
                    <text x={padding - 10} y={padding + 10} textAnchor="end" fill="#94a3b8" fontSize="12">Complexity</text>
                    <text x={width - padding} y={height - padding + 20} textAnchor="end" fill="#94a3b8" fontSize="12">Time</text>

                    {/* Standard Path (Red/Orange) */}
                    <path
                        d={curve1}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeDasharray={isVisible ? "1000" : "0"}
                        strokeDashoffset={isVisible ? "0" : "1000"}
                        className="graph-line standard"
                    />
                    <text x={width - padding - 60} y={padding + 40} fill="#f59e0b" fontSize="14" fontWeight="bold">Copilot Entropy</text>

                    {/* Marie Path (Green/Purple) */}
                    <path
                        d={curve2}
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth="4"
                        strokeDasharray={isVisible ? "1000" : "0"}
                        strokeDashoffset={isVisible ? "0" : "1000"}
                        className="graph-line marie"
                    />
                    <text x={width - padding - 40} y={height - padding - 60} fill="#a855f7" fontSize="14" fontWeight="bold">Marie</text>
                </svg>
            </div>
            <p className="graph-caption">Marie keeps complexity constant as features grow.</p>
        </div>
    );
};
