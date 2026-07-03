import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import './Reminders.css';

const Reminders = () => {
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('study_reminders');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Final Exam', date: '2026-07-15', time: '09:00' },
      { id: 2, title: 'Study Group Meeting', date: '2026-07-06', time: '18:30' }
    ];
  });

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  useEffect(() => {
    localStorage.setItem('study_reminders', JSON.stringify(reminders));
  }, [reminders]);

  const addReminder = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate || !newTime) return;

    const reminder = {
      id: Date.now(),
      title: newTitle,
      date: newDate,
      time: newTime
    };

    setReminders([...reminders, reminder].sort((a, b) => {
      return new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`);
    }));
    setNewTitle('');
    setNewDate('');
    setNewTime('');
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const formatDateTime = (date, time) => {
    const dt = new Date(`${date}T${time}`);
    return dt.toLocaleDateString('en-US', { 
      weekday: 'short', month: 'short', day: 'numeric', 
      hour: 'numeric', minute: '2-digit' 
    });
  };

  return (
    <div className="reminders-container animate-fade-in">
      <header className="page-header">
        <h1>Reminders</h1>
        <p className="subtitle">Never miss a deadline or study session.</p>
      </header>

      <div className="reminders-content">
        <div className="add-reminder-card glass-panel">
          <h2><Bell size={20} /> Add New Reminder</h2>
          <form onSubmit={addReminder} className="reminder-form">
            <div className="form-group">
              <label>Title</label>
              <input 
                type="text" 
                placeholder="e.g. Physics Midterm"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <div className="input-with-icon">
                  <Calendar size={18} />
                  <input 
                    type="date" 
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Time</label>
                <div className="input-with-icon">
                  <Clock size={18} />
                  <input 
                    type="time" 
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="btn-add">
              <Plus size={20} /> Create Reminder
            </button>
          </form>
        </div>

        <div className="reminders-list">
          <h2>Upcoming</h2>
          {reminders.length === 0 ? (
            <p className="empty-text">No upcoming reminders.</p>
          ) : (
            <div className="reminders-grid">
              {reminders.map(reminder => (
                <div key={reminder.id} className="reminder-card glass-panel">
                  <div className="reminder-info">
                    <h3>{reminder.title}</h3>
                    <p className="reminder-datetime">
                      {formatDateTime(reminder.date, reminder.time)}
                    </p>
                  </div>
                  <button 
                    className="btn-delete" 
                    onClick={() => deleteReminder(reminder.id)}
                    title="Delete Reminder"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reminders;
