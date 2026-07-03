import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import './PomodoroTimer.css';

const PomodoroTimer = () => {
  const [mode, setMode] = useState('focus'); // focus, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  const times = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      // Play sound here
      if (mode === 'focus') {
        const newCycles = cycles + 1;
        setCycles(newCycles);
        if (newCycles % 4 === 0) {
          setMode('longBreak');
          setTimeLeft(times.longBreak);
        } else {
          setMode('shortBreak');
          setTimeLeft(times.shortBreak);
        }
      } else {
        setMode('focus');
        setTimeLeft(times.focus);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, cycles]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(times[mode]);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(times[newMode]);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = ((times[mode] - timeLeft) / times[mode]) * 100;

  return (
    <div className="pomodoro-container animate-fade-in">
      <header className="page-header">
        <h1>Pomodoro Timer</h1>
        <p className="subtitle">Stay focused and manage your study intervals.</p>
      </header>

      <div className="timer-wrapper glass-panel">
        <div className="mode-selector">
          <button 
            className={`mode-btn ${mode === 'focus' ? 'active' : ''}`}
            onClick={() => switchMode('focus')}
          >
            Focus
          </button>
          <button 
            className={`mode-btn ${mode === 'shortBreak' ? 'active' : ''}`}
            onClick={() => switchMode('shortBreak')}
          >
            Short Break
          </button>
          <button 
            className={`mode-btn ${mode === 'longBreak' ? 'active' : ''}`}
            onClick={() => switchMode('longBreak')}
          >
            Long Break
          </button>
        </div>

        <div className="timer-circle-container">
          <svg className="timer-svg" viewBox="0 0 100 100">
            <circle className="timer-track" cx="50" cy="50" r="45"></circle>
            <circle 
              className="timer-progress" 
              cx="50" cy="50" r="45"
              style={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
            ></circle>
          </svg>
          <div className="timer-display">
            <h2>{formatTime(timeLeft)}</h2>
            <p>{mode === 'focus' ? 'Time to focus!' : 'Take a breather'}</p>
          </div>
        </div>

        <div className="timer-controls">
          <button className="control-btn play-pause" onClick={toggleTimer}>
            {isActive ? <Pause fill="currentColor" size={28} /> : <Play fill="currentColor" size={28} />}
          </button>
          <button className="control-btn reset" onClick={resetTimer}>
            <RotateCcw size={24} />
          </button>
        </div>

        <div className="cycles-tracker">
          <p>Completed Cycles: <span>{cycles}</span></p>
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;
