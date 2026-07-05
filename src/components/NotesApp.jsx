import React, { useState } from 'react';
import NoteCard from './NoteCard';
import { Plus, Search, FileText, Sparkles, X, Check } from 'lucide-react';

const NotesApp = ({ notes, onAddNote, onDeleteNote, onUpdateNote, onTogglePin }) => {
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // New Note State (for Keep-style expanding input at the top)
  const [isExpanding, setIsExpanding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Personal');
  const [newColor, setNewColor] = useState('default');

  // Edit Modal State
  const [editingNote, setEditingNote] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState('Personal');
  const [editColor, setEditColor] = useState('default');

  const categories = ['Work', 'Personal', 'Idea', 'Study', 'Other'];
  const noteColors = ['default', 'blue', 'green', 'yellow', 'purple', 'red'];

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (newContent.trim() === '' && newTitle.trim() === '') return;

    onAddNote({
      title: newTitle,
      content: newContent,
      category: newCategory,
      color: newColor,
      pinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setNewCategory('Personal');
    setNewColor('default');
    setIsExpanding(false);
  };

  const handleEditClick = (note) => {
    setEditingNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategory(note.category);
    setEditColor(note.color);
  };

  const handleEditSave = () => {
    if (editContent.trim() === '' && editTitle.trim() === '') return;

    onUpdateNote(editingNote.id, {
      title: editTitle,
      content: editContent,
      category: editCategory,
      color: editColor,
      updatedAt: new Date().toISOString()
    });

    setEditingNote(null);
  };

  const handleEditCancel = () => {
    setEditingNote(null);
  };

  // Filter notes based on Search and Category selection
  // Demonstrate Advanced JS Array Methods (filter, find)
  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.category.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = 
      selectedCategoryFilter === 'All' || 
      note.category.toLowerCase() === selectedCategoryFilter.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Split pinned and unpinned notes
  const pinnedNotes = filteredNotes.filter(n => n.pinned);
  const otherNotes = filteredNotes.filter(n => !n.pinned);

  return (
    <div className="notes-view" style={{ animation: 'fadeIn var(--transition-normal)' }}>
      {/* Header Info */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText className="text-accent" size={28} />
          <span>Notes Manager</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>Capture ideas, keep documentation snippets, and organize them into visual categories.</p>
      </div>

      {/* Google Keep-style Expandable Adding Panel */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
        <div 
          className="glass-card" 
          style={{ 
            maxWidth: '600px', 
            width: '100%', 
            padding: isExpanding ? '1.5rem' : '0.75rem 1.25rem',
            cursor: isExpanding ? 'default' : 'pointer',
            transition: 'all 0.25s ease'
          }}
          onClick={() => !isExpanding && setIsExpanding(true)}
        >
          {!isExpanding ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-tertiary)' }}>
              <span>Take a note...</span>
              <Plus size={20} />
            </div>
          ) : (
            <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} id="add-note-form">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Title"
                  className="input-control"
                  style={{ border: 'none', background: 'transparent', padding: '0.25rem 0', fontSize: '1.1rem', fontWeight: '600' }}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  id="new-note-title"
                />
                <button 
                  type="button" 
                  className="action-btn" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanding(false);
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <textarea
                placeholder="Take a note..."
                className="input-control"
                style={{ border: 'none', background: 'transparent', padding: '0.25rem 0', minHeight: '80px', fontSize: '0.95rem' }}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                autoFocus
                required
                id="new-note-content"
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-glass)' }}>
                {/* Category Selection */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="form-label" style={{ margin: 0 }}>Category:</span>
                  <select
                    className="input-control"
                    style={{ padding: '0.25rem 0.5rem', width: 'auto', fontSize: '0.85rem' }}
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    id="new-note-category"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Color Selector */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="form-label" style={{ margin: 0 }}>Color:</span>
                  <div className="color-picker">
                    {noteColors.map(color => (
                      <div
                        key={color}
                        className={`color-option color-option-${color} ${newColor === color ? 'selected' : ''}`}
                        onClick={() => setNewColor(color)}
                        title={`${color} theme`}
                      />
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }} id="save-note-btn">
                  <span>Save Note</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="notes-header-actions">
        {/* Search */}
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="input-control search-input"
            placeholder="Search notes by title, content or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="notes-search-input"
          />
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', padding: '0.2rem' }}>
          <button 
            className={`btn ${selectedCategoryFilter === 'All' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
            onClick={() => setSelectedCategoryFilter('All')}
            id="notes-filter-all"
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn ${selectedCategoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
              onClick={() => setSelectedCategoryFilter(cat)}
              id={`notes-filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Notes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Pinned Section */}
        {pinnedNotes.length > 0 && (
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
              Pinned Notes ({pinnedNotes.length})
            </h4>
            <div className="notes-grid">
              {pinnedNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={onDeleteNote}
                  onEditClick={handleEditClick}
                  onTogglePin={onTogglePin}
                />
              ))}
            </div>
          </div>
        )}

        {/* Others Section */}
        <div>
          {pinnedNotes.length > 0 && otherNotes.length > 0 && (
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
              Others ({otherNotes.length})
            </h4>
          )}
          {filteredNotes.length === 0 ? (
            <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
              <FileText size={48} className="empty-state-icon" />
              <h3>No notes found</h3>
              <p>
                {searchQuery || selectedCategoryFilter !== 'All' 
                  ? "No notes matched your search criteria." 
                  : "You haven't written any notes yet. Create one above!"}
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {otherNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={onDeleteNote}
                  onEditClick={handleEditClick}
                  onTogglePin={onTogglePin}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal Dialog */}
      {editingNote && (
        <div className="modal-overlay" onClick={handleEditCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} className="text-accent" />
                <span>Edit Note</span>
              </h3>
              <button className="action-btn" onClick={handleEditCancel}>
                <X size={18} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label" htmlFor="edit-note-title-input">Title</label>
                <input
                  type="text"
                  className="input-control"
                  id="edit-note-title-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Note title..."
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="edit-note-content-input">Content</label>
                <textarea
                  className="input-control"
                  id="edit-note-content-input"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Write something details..."
                  style={{ minHeight: '120px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div className="form-group" style={{ flexGrow: 1 }}>
                  <label className="form-label" htmlFor="edit-note-category-select">Category</label>
                  <select
                    className="input-control"
                    id="edit-note-category-select"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Note Color theme</label>
                  <div className="color-picker" style={{ marginTop: '0.5rem' }}>
                    {noteColors.map(color => (
                      <div
                        key={color}
                        className={`color-option color-option-${color} ${editColor === color ? 'selected' : ''}`}
                        onClick={() => setEditColor(color)}
                        title={`${color} theme`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={handleEditCancel}>
                <X size={16} />
                <span>Cancel</span>
              </button>
              <button className="btn btn-primary" onClick={handleEditSave} id="edit-save-btn">
                <Check size={16} />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesApp;
