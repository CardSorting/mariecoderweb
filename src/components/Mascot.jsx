import React from 'react';

export const Mascot = ({ className, ...props }) => (
    <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
    >
        <defs>
            <linearGradient id="hairGrad" x1="12" y1="16" x2="52" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A1C4FD" />
                <stop offset="1" stopColor="#C2E9FB" />
            </linearGradient>
            <linearGradient id="blushGrad" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#FBC2EB" stopOpacity="0.6" />
                <stop offset="1" stopColor="#FED6E3" stopOpacity="0" />
            </linearGradient>
            <filter id="mascotGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>

        {/* Character Hair / Frame - Hints at "M" shape */}
        <path d="M12 32C12 20.9543 20.9543 12 32 12C43.0457 12 52 20.9543 52 32V48L42 38L32 48L22 38L12 48V32Z" fill="url(#hairGrad)" stroke="#687076" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Face */}
        <path d="M22 28C22 22.4772 26.4772 18 32 18C37.5228 18 42 22.4772 42 28V40C42 45.5228 37.5228 50 32 50C26.4772 50 22 45.5228 22 40V28Z" fill="white" stroke="#687076" strokeWidth="1" />

        {/* Eyes - Soft and friendly */}
        <circle cx="28" cy="32" r="1.5" fill="#4A5568" />
        <circle cx="36" cy="32" r="1.5" fill="#4A5568" />

        {/* Smile */}
        <path d="M30 38C31 39 33 39 34 38" stroke="#4A5568" strokeWidth="1" strokeLinecap="round" />

        {/* Blushes */}
        <circle cx="25" cy="36" r="3" fill="url(#blushGrad)" />
        <circle cx="39" cy="36" r="3" fill="url(#blushGrad)" />

        {/* Signature Sparkle in Hair */}
        <g filter="url(#mascotGlow)">
            <path d="M46 12L48 16L52 18L48 20L46 24L44 20L40 18L44 16L46 12Z" fill="white" />
            <circle cx="46" cy="18" r="1" fill="#FEF3C7" />
        </g>
    </svg>
);
