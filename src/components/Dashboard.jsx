import React from 'react';
import './Dashboard.css';

function Dashboard({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="dashboard">
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p className="stat-value">{total}</p>
                </div>
                <div className="stat-card">
                    <h3>Completed</h3>
                    <p className="stat-value text-success">{completed}</p>
                </div>
                <div className="stat-card">
                    <h3>Pending</h3>
                    <p className="stat-value text-warning">{pending}</p>
                </div>
            </div>

            <div className="progress-container">
                <div className="progress-header">
                    <span>Overall Progress</span>
                    <span>{percentage}%</span>
                </div>
                <div className="progress-bar-bg">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
