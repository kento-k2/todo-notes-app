import React, { useState } from 'react';
import TodoItem from './TodoItem';
import { Plus, CheckSquare, Calendar, Filter, Sparkles } from 'lucide-react';

const TodoApp = ({ todos, onAddTodo, onToggleTodo, onDeleteTodo, onUpdateTodo }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'pending' | 'completed'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTitle.trim() === '') return;
    
    onAddTodo({
      title: newTitle,
      dueDate: newDueDate || null,
      completed: false
    });

    setNewTitle('');
    setNewDueDate('');
  };

  // Filter logic using ES6+ Array Methods
  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="todo-view" style={{ animation: 'fadeIn var(--transition-normal)' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckSquare className="text-accent" size={28} />
          <span>Task Planner</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>Organize your daily activities, set deadlines, and track your progress.</p>
      </div>

      <div className="todo-layout">
        {/* Left Side: Add Task Form */}
        <div className="glass-card" style={{ position: 'sticky', top: '2rem' }}>
          <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} className="text-accent" />
            <span>Create New Task</span>
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} id="add-todo-form">
            <div className="form-group">
              <label className="form-label" htmlFor="task-title-input">Task Title</label>
              <input
                type="text"
                className="input-control"
                id="task-title-input"
                placeholder="What needs to be done?"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="task-due-date">Due Date (Optional)</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type="date"
                  className="input-control"
                  id="task-due-date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }} id="add-task-btn">
              <Plus size={18} />
              <span>Add Task</span>
            </button>
          </form>

          {/* Mini Stats Panel */}
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Total Tasks:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{totalCount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Completed:</span>
              <strong style={{ color: 'var(--success)' }}>{completedCount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Pending:</span>
              <strong style={{ color: 'var(--warning)' }}>{pendingCount}</strong>
            </div>
          </div>
        </div>

        {/* Right Side: List and Filters */}
        <div className="todo-list-container">
          {/* Filters Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div className="tab-container" style={{ marginBottom: 0 }}>
              <button
                className={`tab-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
                id="filter-btn-all"
              >
                All ({totalCount})
              </button>
              <button
                className={`tab-btn ${filter === 'pending' ? 'active' : ''}`}
                onClick={() => setFilter('pending')}
                id="filter-btn-pending"
              >
                Pending ({pendingCount})
              </button>
              <button
                className={`tab-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
                id="filter-btn-completed"
              >
                Completed ({completedCount})
              </button>
            </div>
          </div>

          {/* Actual List */}
          <div className="todo-list" style={{ marginTop: '0.5rem' }}>
            {filteredTodos.length === 0 ? (
              <div className="empty-state">
                <CheckSquare size={48} className="empty-state-icon" />
                <h3>No tasks found</h3>
                <p>
                  {filter === 'all'
                    ? "Your planner is empty. Add a task to get started!"
                    : filter === 'completed'
                    ? "You haven't completed any tasks yet. Keep going!"
                    : "No pending tasks. You are all caught up!"}
                </p>
              </div>
            ) : (
              filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={onToggleTodo}
                  onDelete={onDeleteTodo}
                  onUpdate={onUpdateTodo}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
