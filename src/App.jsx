import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SubjectFilter from './components/SubjectFilter';
import { BookOpen } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('study-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('study-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([task, ...tasks]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Extract unique subjects for filter
  // We use a Set to get unique values, then sort them
  const subjects = [...new Set(tasks.map(t => t.subject))].sort();

  const filteredTasks = filter === 'All'
    ? tasks
    : tasks.filter(t => t.subject === filter);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <BookOpen className="logo-icon" size={32} color="var(--primary-color)" />
          <div>
            <h1>Smart Study Planner</h1>
            <p className="subtitle">Plan Smart. Study Better.</p>
          </div>
        </div>
      </header>

      <Dashboard tasks={tasks} />

      <TaskForm onAddTask={addTask} />

      {tasks.length > 0 && (
        <SubjectFilter
          subjects={subjects}
          currentFilter={filter}
          onFilterChange={setFilter}
        />
      )}

      <TaskList
        tasks={filteredTasks}
        onToggleComplete={toggleComplete}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;
