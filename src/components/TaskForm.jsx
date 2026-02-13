import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
    const [subject, setSubject] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!subject || !date) return;

        onAddTask({
            id: Date.now(),
            subject,
            date,
            time,
            priority,
            completed: false,
        });

        setSubject('');
        setDate('');
        setTime('');
        setPriority('Medium');
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Subject (e.g., Math, History)"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                />
            </div>
            <div className="form-row">
                <div className="form-group">
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>
            <button type="submit" className="add-btn">
                <Plus size={20} />
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;
