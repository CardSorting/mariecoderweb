import React, { useEffect, useRef, useState } from 'react';
import '../pages/Pitch.css';

export const SludgeVis = () => {
    const [mode, setMode] = useState('copilot'); // 'copilot', 'marie'
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const frameRef = useRef(0);
    const linesRef = useRef([]);

    // Configuration
    const LINE_HEIGHT = 8;
    const BASE_SPEED = 3;

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = 300;

        const resize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = 300;
        };
        window.addEventListener('resize', resize);

        const spawnLine = () => {
            const isMarie = mode === 'marie';
            const w = 20 + Math.random() * 80;

            // Assign a "Cluster" ID (0-4) to simulate functions/blocks
            const cluster = Math.floor(Math.random() * 5);

            // Determine structure properties
            let targetX;
            let indent = 0;

            // Initial randomness
            let x = Math.random() * (width - w);

            // If spawning in Marie mode, start ordered? 
            // Better to spawn random and snap to show "Work being done"
            // But if we want steady state Marie, it should be ordered.
            // Let's spawn ordered in Marie mode for new lines, 
            // but the *main* effect is switching modes.

            if (isMarie) {
                indent = Math.floor(Math.random() * 3) + 1; // Indented inside function
                if (Math.random() > 0.8) indent = 0; // Function definition
                targetX = 50 + (indent * 20);
                x = targetX; // Start ordered
            }

            // Calculate target Y based on cluster? 
            // Difficult in a falling stream. We'll simulate vertical clustering locally.

            return {
                x: x,
                y: -20,
                w: w,
                h: LINE_HEIGHT,
                targetX: null, // Calculated dynamically
                indent: indent,
                cluster: cluster,
                speed: BASE_SPEED + Math.random() * 2,
                color: isMarie ? '#a855f7' : '#94a3b8',
                settled: false,
                jitter: isMarie ? 0 : (Math.random() - 0.5) * 2,
                mode: isMarie ? 'marie' : 'copilot',
                isBug: !isMarie && Math.random() > 0.90, // 10% bugs in copilot
                deleted: false // For bugs in Marie mode
            };
        };

        const update = () => {
            frameRef.current++;

            // Trails
            ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
            ctx.fillRect(0, 0, width, height);

            // Spawn
            if (frameRef.current % 4 === 0 && linesRef.current.length < 150) {
                linesRef.current.push(spawnLine());
            }

            // Update & Draw
            linesRef.current.forEach((line, i) => {

                // REFACTORING LOGIC (Transformation)
                if (mode === 'marie') {
                    // 1. Identify Target
                    if (!line.targetX && line.mode === 'copilot') {
                        const indent = (line.isBug) ? 0 : (Math.floor(Math.random() * 3) + 1);
                        line.targetX = 50 + (indent * 20);

                        // If it's a bug, we don't need a target, we delete it
                    }

                    // 2. Handle Bugs (Deletion)
                    if (line.isBug) {
                        line.w *= 0.9; // Shrink
                        line.color = '#ef4444';
                        if (line.w < 2) line.deleted = true;
                    } else {
                        // 3. Handle Normal Code (Alignment)
                        // Lerp X
                        if (line.targetX) {
                            line.x += (line.targetX - line.x) * 0.15;
                        }
                        // Remove Jitter
                        line.jitter *= 0.8;

                        // Change Color to Purple
                        if (Math.abs(line.x - line.targetX) < 10) {
                            line.color = '#a855f7';
                            line.mode = 'marie';
                        }
                    }
                } else {
                    // ENTROPY LOGIC (Decay)
                    if (line.mode === 'marie') {
                        line.color = '#94a3b8'; // Fade to gray
                        line.targetX = null;
                        line.jitter = (Math.random() - 0.5) * 2;
                        line.mode = 'copilot';
                        // Re-introduce bugs?
                        if (Math.random() > 0.95) line.isBug = true;
                    }
                }

                if (line.deleted) return;

                // Physics (Falling)
                if (!line.settled) {
                    line.y += line.speed;
                    line.x += line.jitter;

                    // Floor / Stacking Logic
                    // Add "Cluster Gaps" for Marie
                    let clusterGap = 0;
                    if (mode === 'marie') {
                        // Visual trick: modulate floor by cluster ID to separate them vertically
                        // This implies "Block of code, Gap, Block of code"
                        clusterGap = (line.cluster % 3) * 10;
                    }

                    const floor = height - (i * (LINE_HEIGHT + 2) / 4) % height - clusterGap;

                    if (line.y > floor - 20) {
                        // Loop logic
                        if (line.y > height) {
                            line.y = -20;
                            line.settled = false;

                            // Reset if looping in Copilot mode
                            if (mode === 'copilot') {
                                line.x = Math.random() * (width - line.w);
                                line.targetX = null;
                                line.isBug = Math.random() > 0.9;
                                line.w = 20 + Math.random() * 80; // Reset width if it was shrinking
                            }
                        }
                    }
                }

                // Draw
                ctx.fillStyle = line.color;
                if (mode === 'copilot' && line.isBug) ctx.fillStyle = '#ef4444';

                // Semantic Connectors (Marie Mode)
                // Connect lines within the same "Cluster"
                if (mode === 'marie' && line.mode === 'marie' && i > 0) {
                    const prev = linesRef.current[i - 1];
                    // Only connect if same cluster and close-ish
                    if (prev.mode === 'marie' && prev.cluster === line.cluster && Math.abs(prev.y - line.y) < 20) {
                        if (Math.random() > 0.8) {
                            ctx.beginPath();
                            ctx.moveTo(line.x, line.y);
                            ctx.lineTo(prev.x, prev.y + prev.h); // Connect top of this to bottom of prev
                            ctx.strokeStyle = 'rgba(168, 85, 247, 0.2)';
                            ctx.stroke();
                        }
                    }
                }

                ctx.beginPath();
                ctx.roundRect(line.x, line.y, line.w, line.h, 2);
                ctx.fill();
            });

            // Filter deleted lines periodically
            if (frameRef.current % 60 === 0) {
                linesRef.current = linesRef.current.filter(l => !l.deleted);
            }

            animationRef.current = requestAnimationFrame(update);
        };

        update();

        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener('resize', resize);
        };
    }, [mode]);

    return (
        <div className="sludge-vis-container">
            <div className="vis-controls">
                <button
                    className={`vis-btn ${mode === 'copilot' ? 'active' : ''}`}
                    onClick={() => setMode('copilot')}
                >
                    Copilot (Entropy)
                </button>
                <button
                    className={`vis-btn ${mode === 'marie' ? 'active' : ''}`}
                    onClick={() => setMode('marie')}
                >
                    Marie (Refactor)
                </button>
            </div>

            <div className="vis-canvas-wrapper">
                <canvas
                    ref={canvasRef}
                    className={`vis-canvas ${mode}`}
                />
                {mode === 'copilot' && (
                    <div className="vis-overlay error-overlay">
                        ⚠ 12% BUGS DETECTED
                    </div>
                )}
                {mode === 'marie' && (
                    <div className="vis-overlay success-overlay">
                        ✨ BUGS SQUASHED • OPTIMIZED
                    </div>
                )}
            </div>
            <p className="vis-caption">
                {mode === 'copilot'
                    ? "Copilot generates random, buggy code."
                    : "Marie groups logic, fixes bugs, and enforces architecture."}
            </p>
        </div>
    );
};
