import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Timer, Bell, BookOpen, BrainCircuit } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/todo', label: 'To-Do List', icon: CheckSquare },
  { path: '/pomodoro', label: 'Timer', icon: Timer },
  { path: '/reminders', label: 'Reminders', icon: Bell },
  { path: '/flashcards', label: 'Flashcards', icon: BookOpen },
  { path: '/quiz', label: 'Quizzes', icon: BrainCircuit },
];

const Sidebar = () => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-icon">S</div>
        <h2>StudyPlan</h2>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon className="nav-icon" size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">U</div>
          <div className="user-info">
            <p className="name">User</p>
            <p className="status">Ready to study</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
