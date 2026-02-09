import React, { useState, useEffect } from 'react';
import { DeepInsights } from './DeepInsights';

export const PitchDemo = () => {
    const [step, setStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [health, setHealth] = useState({
        average: 32,
        clutterCount: 15,
        joyfulFiles: 2,
        plumbingFiles: 8,
        zoningViolations: 12,
        isJoyful: false,
        alerts: [
            { icon: '❗', color: '#ef4444', message: '<strong>Architectural Void</strong>: Logic is fragmented.' },
            { icon: '🕸️', color: '#f59e0b', message: '<strong>Legacy Sludge</strong>: verify_user_auth.js has 4 distinct responsibilities.' }
        ]
    });

    const ritualSteps = [
        {
            label: "The Jungle",
            code:
                `// utils/helpers.js
function processUser(u, d, f) {
  if (u.type == 'admin') {
    // direct db access in helper?? 
    db.query('UPDATE users SET ...'); 
  }
  // obscure logic 
  return d.map(x => x * f + (u.id % 2));
}

// TODO: cleanup this mess later
// FIXME: this crashes sometimes`,
            btnText: "Start Soul Scan 🔍",
            status: "Detected: High Cognitive Load"
        },
        {
            label: "Soul Scan",
            code:
                `// Scanning...
// [Analyzing] utils/helpers.js
// ⚠️ Violation: Database access in generic utility
// ⚠️ Violation: Unclear variable naming (u, d, f)
// ⚠️ Violation: Mixed levels of abstraction

// [Identifying Zones]
// - Infrastructure: Database calls
// - Business Logic: User processing
// - Plumbing: Math operations`,
            btnText: "Processing...",
            status: "Mapping Dependency Law..."
        },
        {
            label: "Joy Zoning",
            code:
                `// 📂 src/domain/users/UserCore.ts
export const promoteUser = (user: User) => {
  // Pure business logic
  return user.withRole('admin');
};

// 📂 src/infrastructure/db/UserRepo.ts
export const persistUser = async (user: User) => {
  // Isolated side-effects
  await db.update(user);
};

// ✨ Clarity restored.`,
            btnText: "Perform Genesis Ritual ✨",
            status: "Proposed Structure Ready"
        },
        {
            label: "Garden Bloom",
            code:
                `// 🌸 The Garden is Singing

/**
 * "Joyful code is where humans think.
 *  Guard it fiercely."
 */

// All violations resolved.
// 0 Sludge items remaining.
`,
            btnText: "Reset Demo",
            status: "State: Evergreen 🌲"
        }
    ];

    const handleNext = () => {
        if (isProcessing) return;

        if (step === 3) {
            setStep(0);
            setHealth({
                average: 32,
                clutterCount: 15,
                joyfulFiles: 2,
                plumbingFiles: 8,
                zoningViolations: 12,
                isJoyful: false,
                alerts: [
                    { icon: '❗', color: '#ef4444', message: '<strong>Architectural Void</strong>: Logic is fragmented.' },
                    { icon: '🕸️', color: '#f59e0b', message: '<strong>Legacy Sludge</strong>: verify_user_auth.js has 4 distinct responsibilities.' }
                ]
            });
            return;
        }

        setIsProcessing(true);

        if (step === 0) {
            // Transition to Scan
            setStep(1);
            // Simulate scanning metrics
            let progress = 0;
            const interval = setInterval(() => {
                progress += 5;
                setHealth(prev => ({
                    ...prev,
                    average: 30 + Math.floor(Math.random() * 10),
                    clutterCount: 15 - Math.floor(progress / 20),
                }));
                if (progress >= 100) {
                    clearInterval(interval);
                    advanceToZoning();
                }
            }, 100);
        } else if (step === 2) {
            // Transition to bloom
            let progress = 0;
            const interval = setInterval(() => {
                progress += 2;
                setHealth(prev => ({
                    ...prev,
                    average: Math.min(98, prev.average + 1),
                    clutterCount: Math.max(0, prev.clutterCount - 1),
                    zoningViolations: Math.max(0, prev.zoningViolations - 1),
                    joyfulFiles: prev.joyfulFiles + 1
                }));
                if (progress >= 100) {
                    clearInterval(interval);
                    finishBloom();
                }
            }, 30);
        }
    };

    const advanceToZoning = () => {
        setStep(2);
        setIsProcessing(false);
        setHealth({
            average: 65,
            clutterCount: 4,
            joyfulFiles: 8,
            plumbingFiles: 12,
            zoningViolations: 0,
            isJoyful: false,
            alerts: [
                { icon: '💡', color: '#f59e0b', message: '<strong>Structure Proposed</strong>: 3 files moving to <code>infrastructure/</code>.' },
                { icon: '✨', color: '#3b82f6', message: '<strong>Joy Zone</strong>: Domain logic isolated in <code>src/domain</code>.' }
            ]
        });
    };

    const finishBloom = () => {
        setStep(3);
        setIsProcessing(false);
        setHealth({
            average: 98,
            clutterCount: 0,
            joyfulFiles: 24,
            plumbingFiles: 12,
            zoningViolations: 0,
            isJoyful: true,
            alerts: []
        });
    };

    return (
        <div className="glass-card p-6 w-full max-w-5xl soul-scan-container" style={{ display: 'flex', gap: '32px', flexDirection: 'column' }}>

            {/* Header / Controls */}
            <div className="flex justify-between items-center">
                <div>
                    <span className="pitch-tag" style={{ margin: 0, marginRight: '12px' }}>{ritualSteps[step].label}</span>
                    <span className="demo-status-text">{ritualSteps[step].status}</span>
                </div>
                <button
                    onClick={handleNext}
                    className="btn-primary"
                    disabled={isProcessing}
                    style={{ minWidth: '200px' }}
                >
                    {isProcessing ? "Marie is Thinking..." : ritualSteps[step].btnText}
                </button>
            </div>

            <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
                {/* Main Content Area: Split View */}
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    {/* Code Window */}
                    <div className="demo-window" style={{ flex: '1.5', minWidth: '300px', height: '450px' }}>
                        <div className={`soul-scan-beam ${step === 1 ? 'active' : ''}`}></div>
                        <div className="demo-header">
                            <div className="dot red"></div>
                            <div className="dot yellow"></div>
                            <div className="dot green"></div>
                            <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginLeft: '8px' }}>
                                {step === 0 ? 'legacy_spaghetti.js' : step === 3 ? 'src/domain/Core.ts' : 'scanning...'}
                            </span>
                        </div>
                        <div className="demo-code">
                            <code>{ritualSteps[step].code}</code>
                        </div>
                    </div>

                    {/* Deep Insights Panel */}
                    <div style={{ flex: '1', minWidth: '280px' }}>
                        <DeepInsights health={health} />
                    </div>
                </div>
            </div>
        </div>
    );
};
