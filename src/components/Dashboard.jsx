import React, { useState } from 'react';
import { CheckSquare, FileText, AlertCircle, Calendar, Clock, Plus, Check } from 'lucide-react';

const Dashboard = ({ todos, notes, setActiveTab, onAddTodo }) => {
  const [quickTodoTitle, setQuickTodoTitle] = useState('');

  const totalTodos = todos.length;
  const completedTodos = todos.filter(t => t.completed).length;
  const pendingTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
  
  const totalNotes = notes.length;

  const handleQuickTodoSubmit = (e) => {
    e.preventDefault();
    if (quickTodoTitle.trim() === '') return;
    onAddTodo({
      title: quickTodoTitle,
      dueDate: new Date().toISOString().split('T')[0], // Default due today
      completed: false
    });
    setQuickTodoTitle('');
  };

  // Mocking standard days of the week for completion indicators
  // We'll mark Sunday (today) active since we have a completed task in the defaults!
  const weekDays = [
    { day: 'Mon', active: false },
    { day: 'Tue', active: false },
    { day: 'Wed', active: false },
    { day: 'Thu', active: false },
    { day: 'Fri', active: false },
    { day: 'Sat', active: false },
    { day: 'Sun', active: completedTodos > 0 }
  ];

  return (
    <div className="dashboard-view" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Welcome Banner */}
      <div className="glass-card welcome-card">
        <div className="welcome-layout">
          <div className="welcome-text">
            <h2>Welcome back, Ketan!</h2>
            <p>Here is your work space status. You have {pendingTodos} pending tasks and {totalNotes} notes recorded.</p>
          </div>
          <div className="date-badge">
            <Calendar size={15} style={{ color: 'var(--accent)' }} />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="dashboard-grid">
        {/* Stat 1: Task Progress */}
        <div className="glass-card">
          <div className="stat-header">
            <span className="stat-title">Task Completion</span>
            <div className="stat-icon" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
              <CheckSquare size={18} />
            </div>
          </div>
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-desc">{completedTodos} of {totalTodos} completed</div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>

        {/* Stat 2: Notes Analytics */}
        <div className="glass-card">
          <div className="stat-header">
            <span className="stat-title">Notes Captured</span>
            <div className="stat-icon" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
              <FileText size={18} />
            </div>
          </div>
          <div className="stat-value">{totalNotes}</div>
          <div className="stat-desc">Organized across categories</div>
          
          <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.85rem', flexWrap: 'wrap' }}>
            {['Work', 'Personal', 'Idea', 'Study'].map(cat => {
              const count = notes.filter(n => n.category.toLowerCase() === cat.toLowerCase()).length;
              return count > 0 ? (
                <span key={cat} className={`note-category badge-${cat.toLowerCase()}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                  {cat}: {count}
                </span>
              ) : null;
            })}
          </div>
        </div>

        {/* Stat 3: Weekly Activity Tracker widget */}
        <div className="glass-card">
          <div className="stat-header">
            <span className="stat-title">Weekly Tracker</span>
            <div className="stat-icon" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
              <Calendar size={18} />
            </div>
          </div>
          <div className="stat-value" style={{ fontSize: '1rem', margin: '0.5rem 0', fontWeight: '500' }}>Task Completion Calendar</div>
          
          <div className="weekly-grid">
            {weekDays.map(item => (
              <div key={item.day} className="weekly-day">
                <span className="weekly-day-label">{item.day}</span>
                <div className={`weekly-day-dot ${item.active ? 'active' : ''}`}>
                  {item.active ? <Check size={10} /> : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Layout for Quick Overview & Quick Planner */}
      <div className="todo-layout" style={{ gridTemplateColumns: '1fr 1fr' }}>
        
        {/* Column 1: Quick Task Add and Pending List */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3>Quick Task Planner</h3>
          
          {/* Quick Add Form */}
          <form onSubmit={handleQuickTodoSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Quickly add a task due today..."
              className="input-control"
              value={quickTodoTitle}
              onChange={(e) => setQuickTodoTitle(e.target.value)}
              id="quick-todo-input"
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 0.85rem' }}>
              <Plus size={16} />
            </button>
          </form>

          {/* Pending Tasks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1, overflowY: 'auto', maxHeight: '180px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Upcoming Checklist ({todos.filter(t => !t.completed).length})
            </span>
            {todos.filter(t => !t.completed).length === 0 ? (
              <div style={{ padding: '1rem', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-tertiary)' }}>
                All clear! No pending tasks.
              </div>
            ) : (
              todos.filter(t => !t.completed).slice(0, 3).map(todo => (
                <div key={todo.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--accent)', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '500', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                    {todo.title}
                  </span>
                  {todo.dueDate && (
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
                      {todo.dueDate}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>

          <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.82rem' }} onClick={() => setActiveTab('todo')}>
            Open To-Do Planner
          </button>
        </div>

        {/* Column 2: Recent Notes Feed */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3>Recent Ideas</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1, overflowY: 'auto', maxHeight: '240px' }}>
            {notes.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-tertiary)' }}>
                No notes captured yet.
              </div>
            ) : (
              notes.slice(0, 3).map(note => (
                <div key={note.id} style={{ padding: '0.65rem 0.75rem', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '600', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                      {note.title || 'Untitled Note'}
                    </span>
                    <span className={`note-category badge-${note.category.toLowerCase()}`} style={{ fontSize: '0.6rem', padding: '0.1rem 0.3rem' }}>
                      {note.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {note.content}
                  </p>
                </div>
              ))
            )}
          </div>

          <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.82rem', marginTop: 'auto' }} onClick={() => setActiveTab('notes')}>
            Open Notes Canvas
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
