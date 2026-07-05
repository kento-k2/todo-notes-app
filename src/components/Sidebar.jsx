import React from 'react';
import { LayoutDashboard, CheckSquare, FileText, CheckSquare2 } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'todo', name: 'To-Do App', icon: CheckSquare },
    { id: 'notes', name: 'Notes App', icon: FileText },
  ];

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* App Title & Logo */}
        <div className="sidebar-logo">
          <CheckSquare2 size={24} style={{ color: 'var(--bg-sidebar-active)' }} />
          <span>DevFlow</span>
        </div>

        {/* User Profile Widget */}
        <div className="sidebar-profile">
          <div className="profile-avatar">KB</div>
          <div className="profile-info">
            <span className="profile-name">Ketan Bhoye</span>
            <span className="profile-role">Developer</span>
          </div>
        </div>

        {/* Menu Section Label */}
        <div className="sidebar-label">Workspace</div>

        {/* Navigation Items */}
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.id}>
                <button
                  className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false); // Close mobile drawer
                  }}
                  id={`nav-link-${item.id}`}
                >
                  <IconComponent size={18} />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <span className="creator-tag">Course Project</span>
          <span className="creator-name">Minor Project Week 04</span>
        </div>
      </div>
      
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="modal-overlay" 
          onClick={() => setIsOpen(false)} 
          style={{ zIndex: 90, backgroundColor: 'rgba(15, 23, 42, 0.3)' }}
        />
      )}
    </>
  );
};

export default Sidebar;
