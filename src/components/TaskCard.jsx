import React from 'react';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import './TaskCard.css';

function TaskCard({ task, onToggleComplete, onDelete }) {
    const priorityColor = {
        High: 'var(--danger-color)',
        Medium: 'var(--warning-color)',
        Low: 'var(--success-color)',
    };

    return (
        <div className={`task-card ${task.completed ? 'completed' : ''}`}>
            <div className="task-left">
                <button
                    className="toggle-btn"
                    onClick={() => onToggleComplete(task.id)}
                    aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                >
                    {task.completed ? (
                        <CheckCircle className="icon-checked" size={24} />
                    ) : (
                        <Circle className="icon-unchecked" size={24} />
                    )}
                </button>
                <div className="task-info">
                    <h3 className="task-subject">{task.subject}</h3>
                    <div className="task-meta">
                        <span className="task-date">{task.date}</span>
                        {task.time && <span className="task-time"> • {task.time}</span>}
                    </div>
                </div>
            </div>

            <div className="task-right">
                <span
                    className="priority-badge"
                    style={{ backgroundColor: priorityColor[task.priority] + '20', color: priorityColor[task.priority] }}
                >
                    {task.priority}
                </span>
                <button
                    className="delete-btn"
                    onClick={() => onDelete(task.id)}
                    aria-label="Delete task"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
}

export default TaskCard;
