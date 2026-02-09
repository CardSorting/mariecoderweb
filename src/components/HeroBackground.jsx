import React, { useEffect, useRef } from 'react';

export const HeroBackground = () => {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        // Mouse Listeners
        const onMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        };
        window.addEventListener('mousemove', onMouseMove);

        // Grid Points
        const points = [];
        const SPACING = 40;

        for (let x = 0; x < width + SPACING; x += SPACING) {
            for (let y = 0; y < height + SPACING; y += SPACING) {
                points.push({
                    x, y,
                    originX: x, originY: y,
                    phase: Math.random() * Math.PI * 2
                });
            }
        }

        let time = 0;

        const animate = () => {
            time += 0.005;
            ctx.clearRect(0, 0, width, height);

            // Subtle Grid
            ctx.fillStyle = 'rgba(148, 163, 184, 0.03)'; // Very faint slate

            points.forEach(p => {
                // 1. Ambient Wave
                const distCenter = Math.sqrt((p.originX - width / 2) ** 2 + (p.originY - height / 2) ** 2);
                const ambientWave = Math.sin(distCenter * 0.01 - time * 2) * 5;

                // 2. Mouse Interaction (Force Field)
                const distMouse = Math.sqrt((p.originX - mouseRef.current.x) ** 2 + (p.originY - mouseRef.current.y) ** 2);
                const maxDist = 300;
                let mouseOffsetX = 0;
                let mouseOffsetY = 0;

                if (distMouse < maxDist) {
                    const force = (maxDist - distMouse) / maxDist; // 0 to 1
                    const angle = Math.atan2(p.originY - mouseRef.current.y, p.originX - mouseRef.current.x);

                    // Push away effect
                    const push = force * 60;
                    mouseOffsetX = Math.cos(angle) * push;
                    mouseOffsetY = Math.sin(angle) * push;
                }

                // Apply positions
                const finalX = p.originX + mouseOffsetX;
                const finalY = p.originY + ambientWave + mouseOffsetY;

                // Draw dot
                // Opacity increases near mouse
                ctx.fillStyle = distMouse < 300
                    ? `rgba(168, 85, 247, ${0.1 + (1 - distMouse / 300) * 0.3})` // Purple near mouse
                    : 'rgba(148, 163, 184, 0.05)'; // Slate far away

                ctx.beginPath();
                ctx.arc(finalX, finalY, distMouse < 300 ? 1.5 : 1, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animate);
        };

        const animId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="hero-canvas-bg"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none'
            }}
        />
    );
};
