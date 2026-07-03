import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import TodoList from './pages/TodoList';
import PomodoroTimer from './pages/PomodoroTimer';
import Reminders from './pages/Reminders';
import Flashcards from './pages/Flashcards';
import QuizMaker from './pages/QuizMaker';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        
        <main className="main-content">
          <div className="page-wrapper">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/todo" element={<TodoList />} />
              <Route path="/pomodoro" element={<PomodoroTimer />} />
              <Route path="/reminders" element={<Reminders />} />
              <Route path="/flashcards" element={<Flashcards />} />
              <Route path="/quiz" element={<QuizMaker />} />
              {/* Other routes will be added here */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
