import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import './TodoList.css';

const TodoList = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('study_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Read Biology Chapter 4', completed: false, priority: 'high' },
      { id: 2, text: 'Complete Math Assignment', completed: false, priority: 'medium' },
      { id: 3, text: 'Review Spanish Vocab', completed: true, priority: 'low' },
    ];
  });
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(() => {
    localStorage.setItem('study_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      priority
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="todo-container animate-fade-in">
      <header className="page-header">
        <h1>To-Do List</h1>
        <p className="subtitle">Manage your study tasks and assignments.</p>
      </header>

      <div className="todo-content">
        <form onSubmit={addTask} className="add-task-form glass-panel">
          <input 
            type="text" 
            placeholder="What do you need to study?" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="task-input"
          />
          <div className="task-actions">
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className={`priority-select ${priority}`}
            >
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <button type="submit" className="btn-add">
              <Plus size={20} />
              Add Task
            </button>
          </div>
        </form>

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state glass-panel">
              <CheckCircle size={48} className="empty-icon" />
              <h3>All caught up!</h3>
              <p>You have no tasks on your plate.</p>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className={`task-item glass-panel ${task.completed ? 'completed' : ''}`}>
                <button 
                  className="btn-toggle" 
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? (
                    <CheckCircle className="icon-completed" size={24} />
                  ) : (
                    <Circle className="icon-pending" size={24} />
                  )}
                </button>
                
                <span className="task-text">{task.text}</span>
                
                <span className={`task-priority ${task.priority}`}>
                  {task.priority}
                </span>
                
                <button 
                  className="btn-delete" 
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
