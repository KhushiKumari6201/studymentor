import React from 'react';
import { CheckSquare, Timer, Bell, BookOpen } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  // Mock data for initial UI
  const stats = [
    { label: 'Tasks Pending', value: '5', icon: CheckSquare, color: 'var(--accent-primary)' },
    { label: 'Study Hours', value: '12h', icon: Timer, color: 'var(--accent-secondary)' },
    { label: 'Upcoming Reminders', value: '2', icon: Bell, color: 'var(--accent-warning)' },
    { label: 'Decks Mastered', value: '8', icon: BookOpen, color: 'var(--accent-success)' },
  ];

  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Welcome back, Student!</h1>
          <p className="subtitle">Here's an overview of your study progress today.</p>
        </div>
        <div className="date-badge glass-panel">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </div>
      </header>

      <section className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card glass-panel">
            <div className="stat-icon-wrapper" style={{ background: `color-mix(in srgb, ${stat.color} 20%, transparent)` }}>
              <stat.icon size={24} style={{ color: stat.color }} />
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="dashboard-content">
        <section className="recent-activity glass-panel">
          <div className="section-header">
            <h2>Today's Tasks</h2>
            <button className="btn-text">View All</button>
          </div>
          <div className="activity-list">
            {/* Placeholder for tasks */}
            <div className="activity-item">
              <div className="checkbox"></div>
              <span>Review Biology Chapter 4</span>
              <span className="priority high">High</span>
            </div>
            <div className="activity-item">
              <div className="checkbox"></div>
              <span>Complete Math Assignment</span>
              <span className="priority medium">Med</span>
            </div>
            <div className="activity-item">
              <div className="checkbox"></div>
              <span>Flashcards: Spanish Vocab</span>
              <span className="priority low">Low</span>
            </div>
          </div>
        </section>

        <section className="quick-actions glass-panel">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="actions-grid">
            <button className="action-btn">
              <Timer size={20} />
              Start Pomodoro
            </button>
            <button className="action-btn">
              <CheckSquare size={20} />
              New Task
            </button>
            <button className="action-btn">
              <BookOpen size={20} />
              Review Deck
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
