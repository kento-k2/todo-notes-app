import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TodoApp from './components/TodoApp';
import NotesApp from './components/NotesApp';
import { Sun, Moon, Menu, CheckSquare, Sparkles, Bell } from 'lucide-react';

const App = () => {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark mode for premium look
  });

  // State for To-Do tasks (Loaded from Local Storage, with sample defaults)
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) return JSON.parse(saved);
    
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    
    return [
      { id: 't1', title: 'Finish Week 4 Minor Project', dueDate: today, completed: false },
      { id: 't2', title: 'Study Advanced ES6+ Features (Destructuring & Spread)', dueDate: today, completed: true },
      { id: 't3', title: 'Deploy React Dashboard App to GitHub', dueDate: tomorrow, completed: false },
    ];
  });

  // State for Notes (Loaded from Local Storage, with sample defaults)
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    if (saved) return JSON.parse(saved);

    const now = new Date().toISOString();
    return [
      { 
        id: 'n1', 
        title: 'React Hooks Summary', 
        content: 'useState: State management in functional components.\nuseEffect: Manages side effects, dependencies trigger updates.\nuseContext: Access global theme, authentication, or states.', 
        category: 'Study', 
        color: 'blue', 
        pinned: true, 
        createdAt: now, 
        updatedAt: now 
      },
      { 
        id: 'n2', 
        title: 'Styling Strategy', 
        content: 'Using Vanilla CSS variables with custom HSL palettes allows clean Light/Dark transitions. Backdrop blurs (backdrop-filter: blur) create a modern glassmorphic look.', 
        category: 'Work', 
        color: 'purple', 
        pinned: false, 
        createdAt: now, 
        updatedAt: now 
      },
      { 
        id: 'n3', 
        title: 'Future Feature Ideas', 
        content: '- Add calendar layout view\n- Sync with cloud database\n- Export notes as Markdown files', 
        category: 'Idea', 
        color: 'yellow', 
        pinned: false, 
        createdAt: now, 
        updatedAt: now 
      }
    ];
  });

  // Calculate if there are overdue tasks to show notification dot
  const hasNotifications = todos.some(todo => {
    if (todo.completed || !todo.dueDate) return false;
    const today = new Date().toISOString().split('T')[0];
    return todo.dueDate < today;
  });

  // Sync state to local storage using useEffect
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // To-Do CRUD Action Handlers (arrow functions, spread/destructuring)
  const handleAddTodo = (newTodo) => {
    const createdTodo = {
      ...newTodo,
      id: `t_${Date.now()}`
    };
    setTodos(prev => [createdTodo, ...prev]);
  };

  const handleToggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const handleUpdateTodo = (id, updatedFields) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updatedFields } : todo
    ));
  };

  // Notes CRUD Action Handlers (arrow functions, spread/destructuring)
  const handleAddNote = (newNote) => {
    const createdNote = {
      ...newNote,
      id: `n_${Date.now()}`
    };
    setNotes(prev => [createdNote, ...prev]);
  };

  const handleDeleteNote = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  const handleUpdateNote = (id, updatedFields) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, ...updatedFields } : note
    ));
  };

  const handleTogglePinNote = (id) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  // Render correct view tab
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            todos={todos} 
            notes={notes} 
            setActiveTab={setActiveTab} 
            onAddTodo={handleAddTodo}
          />
        );
      case 'todo':
        return (
          <TodoApp 
            todos={todos}
            onAddTodo={handleAddTodo}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
            onUpdateTodo={handleUpdateTodo}
          />
        );
      case 'notes':
        return (
          <NotesApp 
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onUpdateNote={handleUpdateNote}
            onTogglePin={handleTogglePinNote}
          />
        );
      default:
        return <Dashboard todos={todos} notes={notes} setActiveTab={setActiveTab} onAddTodo={handleAddTodo} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Panel Content */}
      <main className="main-content">
        {/* Navigation Navbar bar */}
        <header className="navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              className="mobile-menu-btn" 
              onClick={() => setSidebarOpen(true)}
              title="Open Sidebar"
              id="mobile-sidebar-toggle"
            >
              <Menu size={24} />
            </button>
            <h1 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
              {activeTab === 'dashboard' && 'Workspace Dashboard'}
              {activeTab === 'todo' && 'To-Do Planner'}
              {activeTab === 'notes' && 'Idea Organizer'}
            </h1>
          </div>

          <div className="navbar-actions">
            {/* Creator Branding */}
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.5rem', display: 'inline-block' }}>
              Developer: <strong>Ketan Bhoye</strong>
            </span>
            
            {/* Notification Bell Widget */}
            <button 
              className="navbar-badge-btn" 
              title={hasNotifications ? "Overdue tasks need attention!" : "No new notifications"}
              onClick={() => setActiveTab('dashboard')}
              id="navbar-notification-btn"
            >
              <Bell size={16} />
              {hasNotifications && <span className="badge-dot" />}
            </button>
            
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle-btn" 
              onClick={() => setDarkMode(prev => !prev)}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              id="theme-mode-toggle"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        {/* Dynamic View render */}
        {renderActiveView()}
      </main>
    </div>
  );
};

export default App;
