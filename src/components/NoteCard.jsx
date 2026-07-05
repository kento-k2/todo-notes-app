import React from 'react';
import { Trash2, Edit3, Pin, Calendar, Clock } from 'lucide-react';

const NoteCard = ({ note, onDelete, onEditClick, onTogglePin }) => {
  // Format Date nicely
  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const colorClassMap = {
    default: '',
    blue: 'note-theme-blue',
    green: 'note-theme-green',
    yellow: 'note-theme-yellow',
    purple: 'note-theme-purple',
    red: 'note-theme-red'
  };

  const themeClass = colorClassMap[note.color] || '';
  const isEdited = note.updatedAt && note.updatedAt !== note.createdAt;

  return (
    <div className={`note-card ${themeClass}`}>
      <div className="note-header">
        <h3 className="note-title" title={note.title || 'Untitled Note'}>
          {note.title || 'Untitled Note'}
        </h3>
        <button
          className={`note-pin-btn ${note.pinned ? 'pinned' : ''}`}
          onClick={() => onTogglePin(note.id)}
          title={note.pinned ? "Unpin Note" : "Pin Note"}
          id={`note-pin-btn-${note.id}`}
        >
          <Pin size={16} fill={note.pinned ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p className="note-content">{note.content}</p>

      <div className="note-footer">
        <div className="note-meta">
          <span className={`note-category badge-${note.category.toLowerCase()}`}>
            {note.category}
          </span>
          <span className="note-time" title={isEdited ? `Edited at: ${formatDate(note.updatedAt)}` : `Created at: ${formatDate(note.createdAt)}`}>
            {isEdited ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                <Clock size={10} /> Edited {formatDate(note.updatedAt)}
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                <Calendar size={10} /> {formatDate(note.createdAt)}
              </span>
            )}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <button 
            className="action-btn edit-btn" 
            onClick={() => onEditClick(note)} 
            title="Edit Note"
            id={`note-edit-btn-${note.id}`}
          >
            <Edit3 size={15} />
          </button>
          <button 
            className="action-btn delete-btn" 
            onClick={() => onDelete(note.id)} 
            title="Delete Note"
            id={`note-delete-btn-${note.id}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
