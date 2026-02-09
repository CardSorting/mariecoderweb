import React, { useState, useEffect } from 'react';

export const DebtCalculator = () => {
    const [engineers, setEngineers] = useState(10);
    const [salary, setSalary] = useState(150000);

    // Metrics based on "42% of dev time wasted" (Stripe Report / Retool Report)
    const wastedPercentage = 0.42;

    const annualLoss = engineers * salary * wastedPercentage;
    const hoursLost = engineers * 40 * 52 * wastedPercentage;

    const formatCurrency = (num) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(num);
    };

    const formatNumber = (num) => {
        return new Intl.NumberFormat('en-US').format(Math.round(num));
    };

    return (
        <div className="debt-calculator-container">
            <div className="calculator-header">
                <h3>Calculate Your "Sludge Tax"</h3>
                <p>See what "fast" co-pilots are actually costing you.</p>
            </div>

            <div className="calculator-body">
                <div className="calculator-inputs">
                    <div className="input-group">
                        <label>
                            Team Size
                            <span className="input-val">{engineers} Devs</span>
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="100"
                            value={engineers}
                            onChange={(e) => setEngineers(Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    <div className="input-group">
                        <label>
                            Avg. Salary
                            <span className="input-val">${formatNumber(salary)}</span>
                        </label>
                        <input
                            type="range"
                            min="50000"
                            max="300000"
                            step="10000"
                            value={salary}
                            onChange={(e) => setSalary(Number(e.target.value))}
                            className="slider"
                        />
                    </div>
                </div>

                <div className="calculator-results">
                    <div className="result-item loss">
                        <span className="result-label">Annual Money Burned</span>
                        <span className="result-value">{formatCurrency(annualLoss)}</span>
                        <span className="result-sub">Paid for maintenance, not features.</span>
                    </div>
                    <div className="result-item time">
                        <span className="result-label">Hours Wasted / Year</span>
                        <span className="result-value">{formatNumber(hoursLost)} hrs</span>
                        <span className="result-sub">Equivalent to {Math.round(hoursLost / 2080)} full-time engineers doing <em>nothing</em>.</span>
                    </div>
                </div>
            </div>

            <div className="calculator-footer">
                <p>Marie recovers ~60% of this time in Year 1.</p>
            </div>
        </div>
    );
};
