import React, { useState, useEffect } from 'react';
import { ReasoningVis } from './ReasoningVis';
import { DeepInsights } from './DeepInsights';
import './GenesisRitual.css';

export const GenesisRitual = () => {
    const [phase, setPhase] = useState(0); // 0: Jungle, 1: Scan, 2: Plan, 3: Act, 4: Bloom
    const [thought, setThought] = useState('');
    const [isThinking, setIsThinking] = useState(false);

    // Initial Health
    const [health, setHealth] = useState({
        average: 24,
        clutterCount: 18,
        joyfulFiles: 1,
        plumbingFiles: 12,
        zoningViolations: 8,
        isJoyful: false,
        alerts: [{ icon: '⚠️', message: 'Legacy Sludge Detected' }]
    });

    const phases = [
        { name: "The Jungle", label: "Legacy State" },
        { name: "Soul Scan", label: "Scanning..." },
        { name: "Reasoning", label: "System 2 Planning" },
        { name: "Genesis", label: "Restructuring" },
        { name: "Evergreen", label: "Joy Restored" }
    ];

    const codeSamples = [
        `// ❌ UTILS/MESS.JS
// A classic "Generic Bucket"
const processData = (d, user) => {
  // direct DB call in utils? 
  // violation of dependency law
  db.query('UPDATE stats...'); 
  
  if(user.role == 'admin') {
     // confusing logic
     return d.map(x => x * 2);
  }
};`, // P0
        `// 🔍 SCANNING...
// [Line 5] Violation: Infra leak in utils
// [Line 8] Violation: Implicit business logic

// MAPPING ESSENCE...
// - "db.query" -> Infrastructure (Persistence)
// - "user.role" -> Domain (User Policy)
// - "map" -> Plumbing (Transformation)`, // P1
        `// 🧠 PLAN:
// 1. Extract DB logic to 'infrastructure/persistence'
// 2. Move Policy logic to 'domain/user'
// 3. Keep purely functional transforms in 'plumbing'

// ARCHITECTURAL INTENT:
// - Protect Domain from Infrastructure details
// - Eliminate "Generic Buckets"`, // P2
        `// ♻️ EXECUTING GENESIS...
// Moving files...
// Creating directories...
// Rewriting imports...

// [DONE] src/infrastructure/StatsRepo.ts
// [DONE] src/domain/UserPolicy.ts
`, // P3
        `// 🌸 src/domain/UserPolicy.ts
export const calculateUserStats = (data: number[], role: Role) => {
  // Pure, testable, joyful logic.
  if (role === 'admin') return data.map(double);
  return data;
};

// 📂 src/infrastructure/StatsRepo.ts
export const saveStats = async () => db.update(...);

// ✨ Architecture is now honest.`, // P4
    ];

    const handleNext = () => {
        if (phase >= 4) {
            setPhase(0);
            setHealth({
                average: 24,
                clutterCount: 18,
                joyfulFiles: 1,
                plumbingFiles: 12,
                zoningViolations: 8,
                isJoyful: false,
                alerts: [{ icon: '⚠️', message: 'Legacy Sludge Detected' }]
            });
            setThought('');
            return;
        }

        const next = phase + 1;
        setPhase(next);

        if (next === 1) { // Scan
            triggerScan();
        } else if (next === 2) { // Plan
            triggerReasoning();
        } else if (next === 3) { // Act
            triggerAction();
        } else if (next === 4) { // Bloom
            triggerBloom();
        }
    };

    const triggerScan = () => {
        setIsThinking(true);
        setThought("Analyzing file structure...\nDetecting Dependency Law violations...\nIdentifying 'Generic Buckets'...");
        setTimeout(() => setIsThinking(false), 2000);
    };

    const triggerReasoning = () => {
        setIsThinking(true);
        const thoughts = [
            "Observation: 'utils.js' contains mixed concerns.",
            "Principle: Joy Zoning requires specific homes for all code.",
            "Plan: Decompose 'processData' into Domain and Infrastructure components.",
            "Constraint: Maintain behavior, improve clarity.",
            "Target: 3 new files, 0 generic buckets."
        ];

        let i = 0;
        setThought('');
        const interval = setInterval(() => {
            setThought(prev => prev + (prev ? '\n' : '') + `> ${thoughts[i]}`);
            i++;
            if (i >= thoughts.length) {
                clearInterval(interval);
                setTimeout(() => setIsThinking(false), 500);
            }
        }, 600);
    };

    const triggerAction = () => {
        // Visual updates simulated by code change
    };

    const triggerBloom = () => {
        setHealth({
            average: 99,
            clutterCount: 0,
            joyfulFiles: 25,
            plumbingFiles: 14,
            zoningViolations: 0,
            isJoyful: true,
            alerts: []
        });
    };

    return (
        <div className="genesis-ritual">
            <div className="ritual-stage-display">
                <div className="stage-line"></div>
                <div className="stage-progress" style={{ width: `${(phase / 4) * 100}%` }}></div>
                {phases.map((p, i) => (
                    <div key={i} className={`stage-dot ${i <= phase ? (i < phase ? 'completed' : 'active') : ''}`} title={p.label}></div>
                ))}
            </div>

            <div className="ritual-content-area">
                <div className="code-editor-mock">
                    <div className="editor-header">
                        <div className="dot red"></div><div className="dot yellow"></div><div className="dot green"></div>
                        <span>{phase === 0 ? 'legacy_mess.js' : phase === 4 ? 'src/domain/UserPolicy.ts' : 'Marie.lock'}</span>
                    </div>
                    <div className="editor-body">
                        <div className={`scan-beam ${phase === 1 ? 'active' : ''}`}></div>
                        <code>{codeSamples[phase]}</code>
                    </div>
                    {phase === 2 && <div className="overlay-msg show">Developing Plan...</div>}
                </div>

                <div className="insights-sidebar">
                    <ReasoningVis thought={thought} isThinking={isThinking} />
                    <DeepInsights health={health} />
                </div>
            </div>

            <div className="ritual-controls">
                <button className="btn-primary" onClick={handleNext} disabled={isThinking}>
                    {isThinking ? "Thinking..." : (phase === 4 ? "Reset Demo" : `Next: ${phases[phase + 1]?.name}`)}
                </button>
            </div>
        </div>
    );
};
