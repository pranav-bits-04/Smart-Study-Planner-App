import React from 'react';
import './SubjectFilter.css';

function SubjectFilter({ subjects, currentFilter, onFilterChange }) {
    return (
        <div className="filter-container">
            <span className="filter-label">Filter by Subject:</span>
            <div className="filter-options">
                <button
                    className={`filter-btn ${currentFilter === 'All' ? 'active' : ''}`}
                    onClick={() => onFilterChange('All')}
                >
                    All
                </button>
                {subjects.map(subject => (
                    <button
                        key={subject}
                        className={`filter-btn ${currentFilter === subject ? 'active' : ''}`}
                        onClick={() => onFilterChange(subject)}
                    >
                        {subject}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SubjectFilter;
