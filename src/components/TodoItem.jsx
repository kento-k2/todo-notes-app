import React, { useState } from 'react';
import { Trash2, Edit3, Check, X, Calendar } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [editedDueDate, setEditedDueDate] = useState(todo.dueDate || '');

  // Calculate due date status badge
  const getDueDateStatus = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date().toISOString().split('T')[0];
    if (dueDate < today) {
      return { text: `Overdue: ${dueDate}`, class: 'overdue' };
    } else if (dueDate === today) {
      return { text: 'Due Today', class: 'today' };
    } else {
      return { text: `Due: ${dueDate}`, class: 'upcoming' };
    }
  };

  const dateStatus = getDueDateStatus(todo.dueDate);

  const handleSave = () => {
    if (editedTitle.trim() === '') return;
    onUpdate(todo.id, {
      title: editedTitle,
      dueDate: editedDueDate || null
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTitle(todo.title);
    setEditedDueDate(todo.dueDate || '');
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  if (isEditing) {
    return (
      <div className="todo-item" style={{ flexDirection: 'column', gap: '0.75rem', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            className="input-control"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            placeholder="Task title..."
            id={`edit-todo-title-${todo.id}`}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '220px' }}>
            <Calendar size={16} className="text-secondary" />
            <input
              type="date"
              className="input-control"
              style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
              value={editedDueDate}
              onChange={(e) => setEditedDueDate(e.target.value)}
              id={`edit-todo-date-${todo.id}`}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }} onClick={handleCancel}>
              <X size={16} />
              <span>Cancel</span>
            </button>
            <button className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }} onClick={handleSave}>
              <Check size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-left">
        <div 
          className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo.id)}
          title={todo.completed ? "Mark pending" : "Mark completed"}
          id={`todo-checkbox-${todo.id}`}
        />
        <div className="todo-details">
          <span className="todo-title" style={{ wordBreak: 'break-word' }}>{todo.title}</span>
          <div className="todo-meta">
            {dateStatus && (
              <span className={`todo-date-badge ${dateStatus.class}`}>
                <Calendar size={12} />
                <span>{dateStatus.text}</span>
              </span>
            )}
            <span style={{ 
              fontWeight: '600', 
              color: todo.completed ? 'var(--success)' : 'var(--warning)',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </div>

      <div className="todo-actions">
        <button 
          className="action-btn edit-btn" 
          onClick={() => setIsEditing(true)} 
          title="Edit Task"
          id={`todo-edit-btn-${todo.id}`}
        >
          <Edit3 size={16} />
        </button>
        <button 
          className="action-btn delete-btn" 
          onClick={() => onDelete(todo.id)} 
          title="Delete Task"
          id={`todo-delete-btn-${todo.id}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
