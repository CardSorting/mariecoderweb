import React, { useState, useEffect, useRef } from 'react';
import { GenesisRitual } from '../components/GenesisRitual';
import { ReasoningVis } from '../components/ReasoningVis';
import { DebtCalculator } from '../components/DebtCalculator';
import { EntropyGraph } from '../components/EntropyGraph';
import { SludgeVis } from '../components/SludgeVis';
import { HeroBackground } from '../components/HeroBackground';
import './Pitch.css';

const BackgroundEffects = ({ theme }) => {
    // Legacy wrapper, can remove later if fully replaced
    return (
        <div className="parallax-bg">
            <HeroBackground />
            <div className="bg-gradient-overlay" />
        </div>
    );
};

export const Pitch = () => {
    const [activeSection, setActiveSection] = useState(0);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="pitch-container-v2">

            {/* HER0 SECTION: The Gardener */}
            <section id="hero" className="pitch-section hero-section">
                <BackgroundEffects />
                <div className="hero-content reveal">
                    <span className="pitch-tag-v2">Agentic Coding v2.0</span>
                    <h1 className="hero-title">
                        The End of<br />
                        <span className="text-gradient-primary">Technical Debt.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Copilots generate code. <strong>Marie maintains it.</strong><br />
                        The first AI Architect designed to keep your software fluid, readable, and joyfully clean.
                    </p>
                    <div className="hero-cta-group">
                        <button className="btn-primary" onClick={() => scrollTo('demo')}>
                            Witness the Ritual ✨
                        </button>
                        <button className="btn-secondary">
                            Install Extension
                        </button>
                    </div>
                </div>
            </section>

            {/* PROBLEM: The Copilot Trap */}
            <section className="pitch-section market-section">
                <div className="container centered-layout">
                    <div className="section-header reveal">
                        <span className="pitch-tag-v2">The Hidden Cost</span>
                        <h2>The High Price of "Fast"</h2>
                        <p className="section-lead">AI writes code instantly. You pay for it forever.</p>

                        <div className="market-stat-grid">
                            <div className="stat-card">
                                <div className="stat-icon">💸</div>
                                <div className="stat-number">$300B</div>
                                <div className="stat-label">Lost Annually to "Bad Code"</div>
                                <div className="stat-desc">Global GDP lost to maintenance & technical debt.</div>
                            </div>
                            <div className="stat-card highlight">
                                <div className="stat-icon">📉</div>
                                <div className="stat-number">42%</div>
                                <div className="stat-label">Dev Time Wasted</div>
                                <div className="stat-desc">Engineers fixing bugs instead of building features.</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">🔥</div>
                                <div className="stat-number">High</div>
                                <div className="stat-label">Cognitive Burnout</div>
                                <div className="stat-desc">Review fatigue from generated spaghetti code.</div>
                            </div>
                        </div>

                        {/* Sludge Visualization */}
                        <div className="reveal delay-1">
                            <SludgeVis />
                        </div>

                        {/* Interactive Debt Calculator */}
                        <div className="reveal delay-2">
                            <DebtCalculator />
                        </div>

                        {/* Entropy Graph */}
                        <div className="reveal delay-2">
                            <EntropyGraph />
                        </div>

                        <div className="crisis-cta-container" style={{ marginTop: '40px' }}>
                            <p style={{ marginBottom: '24px', color: '#cbd5e1' }}>
                                <strong>The Truth:</strong> Adding more "autocomplete" just accelerates the mess.<br />
                                You don't need faster typing. You need a Gardener.
                            </p>
                            <button className="btn-primary" onClick={() => scrollTo('demo')}>
                                Stop Paying the Debt Tax 🛑
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURE 1: The Brain (System 2) */}
            <section id="brain" className="pitch-section feature-section">
                <div className="container split-layout">
                    <div className="feature-text reveal">
                        <div className="feature-icon">🧠</div>
                        <h2>The Brain</h2>
                        <h3>She thinks before she types.</h3>
                        <p>
                            Marie doesn't guess. She uses a <strong>Reasoning Stream</strong> to analyze your request, check documentation, and plan her moves. She understands the <em>intent</em> behind your code, not just the syntax.
                        </p>
                        <ul className="feature-list">
                            <li>✅ <strong>Plan &rarr; Act &rarr; Verify</strong> loop</li>
                            <li>✅ Reads your docs & architecture guides</li>
                            <li>✅ Self-corrects when tests fail</li>
                        </ul>
                    </div>
                    <div className="feature-visual reveal delay-1">
                        <ReasoningVis
                            autoExpand={true}
                            isThinking={true}
                            thought={`Task: Refactor UserAuth.ts\n\n1. Analyzing dependency graph...\n2. Identified circular dependency in auth-utils.\n3. Plan: Extract interface to 'types/auth.d.ts'.\n4. Verifying break against existing tests...\n\n> Decision: Safe to refactor.`}
                        />
                    </div>
                </div>
            </section>

            {/* FEATURE 2: The Hands (Genesis Ritual) */}
            <section id="demo" className="pitch-section demo-section">
                <div className="container centered-layout">
                    <div className="section-header reveal">
                        <span className="pitch-tag-v2">Interactive Demo</span>
                        <h2>The Hands</h2>
                        <h3>The Genesis Ritual</h3>
                        <p>Watch Marie transform a legacy "spaghetti" file into a joyful, well-zoned architecture.</p>
                    </div>

                    <div className="demo-wrapper reveal delay-2">
                        <GenesisRitual />
                    </div>
                </div>
            </section>

            {/* JOURNEY: The Gardener's Path */}
            <section className="pitch-section journey-section">
                <div className="container centered-layout">
                    <div className="section-header reveal">
                        <span className="pitch-tag-v2">The Methodology</span>
                        <h2>Fractal Refactoring</h2>
                        <p>Marie's process isn't just about cleaning. It's about establishing <strong>Joy Zones</strong>.</p>
                    </div>

                    <div className="journey-timeline reveal delay-1">
                        <div className="journey-step">
                            <span className="step-icon">🕸️</span>
                            <h3>1. The Tangle</h3>
                            <p>Legacy code. Dependencies are knotted. Logic is opaque. The "Sludge".</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="journey-step">
                            <span className="step-icon">👁️</span>
                            <h3>2. The Scan</h3>
                            <p>Marie builds a <strong>Semantic Graph</strong> of your repo. She identifies "Joy Zones" (pure code) vs "Entropy".</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="journey-step">
                            <span className="step-icon">✨</span>
                            <h3>3. The Ritual</h3>
                            <p>She performs <strong>Genesis Rituals</strong>. Pruning dead branches. Extracting interfaces. Adding tests.</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="journey-step">
                            <span className="step-icon">🌸</span>
                            <h3>4. The Garden</h3>
                            <p>A self-sustaining codebase. Tests pass green. Documentation lives alongside code.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ROADMAP */}
            <section className="pitch-section roadmap-section">
                <div className="container centered-layout">
                    <h2 className="reveal">The Seasons Ahead</h2>
                    <div className="roadmap-grid reveal delay-2">
                        <div className="roadmap-card active">
                            <div className="roadmap-phase">Phase 1: Seed (Q1 2026)</div>
                            <h4>VS Code Gardener</h4>
                            <p>The "Single-Player" Experience.</p>
                            <ul>
                                <li>System 2 Reasoning</li>
                                <li>Genesis Refactoring Rituals</li>
                                <li>Local LLM Support (Ollama)</li>
                            </ul>
                        </div>
                        <div className="roadmap-card">
                            <div className="roadmap-phase">Phase 2: Sprout (Q2 2026)</div>
                            <h4>The Hive Mind</h4>
                            <p>Team Context & Knowledge.</p>
                            <ul>
                                <li>Multi-file Architectural Refactors</li>
                                <li>Shared "Joy Score" Metrics</li>
                                <li>Auto-PR Review Agent</li>
                            </ul>
                        </div>
                        <div className="roadmap-card">
                            <div className="roadmap-phase">Phase 3: Forest (H2 2026)</div>
                            <h4>Self-Healing OS</h4>
                            <p>Autonomous Infrastructure.</p>
                            <ul>
                                <li>CI/CD Integration Agents</li>
                                <li>Automatic Bug Patching</li>
                                <li>Enterprise Knowledge Graph</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONCLUSION: Join the Garden */}
            <section className="pitch-section cta-section">
                <div className="container centered-layout">
                    <h2 className="reveal">Ready to stop fighting the sludge?</h2>
                    <p className="reveal delay-1">Join the waitlist for the first cohort of Joyful Gardeners.</p>
                    <form className="waitlist-form reveal delay-2">
                        <input type="email" placeholder="enter@your.garden" />
                        <button type="submit" className="btn-primary">Plant Seed 🌱</button>
                    </form>
                </div>
            </section>

        </div>
    );
};

export default Pitch;

