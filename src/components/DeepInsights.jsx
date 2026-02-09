import React from 'react';
import './DeepInsights.css';

export const DeepInsights = ({ health }) => {
    // Calculate color based on average health
    const getHealthColor = (score) => {
        if (score >= 80) return '#10b981'; // Green
        if (score >= 50) return '#f59e0b'; // Orange
        return '#ef4444'; // Red
    };

    const strokeColor = getHealthColor(health.average);

    return (
        <div className="vitality-card">
            <div className="vitality-header">
                <h2>Project Vitality</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {!health.isJoyful && <span style={{ fontSize: '0.8rem', padding: '4px 12px', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', borderRadius: '100px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>Needs Tidying</span>}
                    {health.isJoyful && <span style={{ fontSize: '0.8rem', padding: '4px 12px', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', borderRadius: '100px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>Garden Bloom</span>}
                </div>
            </div>

            <div className="vitality-main-grid">
                <div className={`stat-circle ${!health.isJoyful ? 'pulse' : ''}`}>
                    <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg"
                            d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path className="circle"
                            strokeDasharray={`${health.average}, 100`}
                            style={{ stroke: strokeColor }}
                            d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <text x="18" y="20.35" className="percentage">{health.average}%</text>
                    </svg>
                </div>
                <span className="stat-label">Collective Joy</span>
            </div>

            <div className="vitality-secondary-stats">
                <div className="v-stat-item">
                    <span className="v-stat-value">{health.clutterCount}</span>
                    <span className="v-stat-label">Clutter Items</span>
                </div>
                <div className="v-stat-item">
                    <span className="v-stat-value">{health.joyfulFiles}</span>
                    <span className="v-stat-label">Joyful Files</span>
                </div>
                <div className="v-stat-item">
                    <span className="v-stat-value">{health.plumbingFiles}</span>
                    <span className="v-stat-label">Plumbing Files</span>
                </div>
                <div className="v-stat-item" style={{ color: health.zoningViolations > 0 ? '#fb7185' : 'inherit' }}>
                    <span className="v-stat-value">{health.zoningViolations}</span>
                    <span className="v-stat-label">Zoning Violations</span>
                </div>
            </div>

            <div className="gratitude-log-section" style={{ marginTop: '24px' }}>
                <h3>Marie's Whispers</h3>
                <div className="v-log-list">
                    {health.alerts && health.alerts.map((alert, i) => (
                        <div key={i} className="v-log-item" style={{ borderLeft: `3px solid ${alert.color || '#a855f7'}` }}>
                            <span className="v-log-icon">{alert.icon}</span>
                            <div className="v-log-content">
                                <p dangerouslySetInnerHTML={{ __html: alert.message }}></p>
                            </div>
                        </div>
                    ))}
                    {health.alerts && health.alerts.length === 0 && (
                        <div className="v-log-item" style={{ borderLeft: '3px solid #10b981' }}>
                            <span className="v-log-icon">✨</span>
                            <div className="v-log-content">
                                <p>The garden is serene. No weeds detected.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
