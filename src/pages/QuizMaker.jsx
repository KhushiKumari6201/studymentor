import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Play, CheckCircle } from 'lucide-react';
import './QuizMaker.css';

const QuizMaker = () => {
  const [quizzes, setQuizzes] = useState(() => {
    const saved = localStorage.getItem('study_quizzes');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Physics Basics',
        questions: [
          {
            id: 1,
            text: 'What is the speed of light in a vacuum?',
            options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10¹⁰ m/s', '1.5×10⁸ m/s'],
            correct: 0
          },
          {
            id: 2,
            text: "Newton's Second Law of Motion states that Force equals:",
            options: ['Mass × Velocity', 'Mass × Acceleration', 'Mass / Acceleration', 'Momentum / Time'],
            correct: 1
          }
        ]
      },
      {
        id: 2,
        title: 'Biology Essentials',
        questions: [
          {
            id: 3,
            text: 'What is the powerhouse of the cell?',
            options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
            correct: 2
          },
          {
            id: 4,
            text: 'Which molecule carries genetic information in most living organisms?',
            options: ['RNA', 'DNA', 'ATP', 'Protein'],
            correct: 1
          },
          {
            id: 5,
            text: 'How many chromosomes do normal human cells contain?',
            options: ['23', '44', '46', '48'],
            correct: 2
          }
        ]
      },
      {
        id: 3,
        title: 'Mathematics',
        questions: [
          {
            id: 6,
            text: 'What is the value of π (pi) to two decimal places?',
            options: ['3.12', '3.14', '3.16', '3.41'],
            correct: 1
          },
          {
            id: 7,
            text: 'What is the derivative of sin(x)?',
            options: ['-cos(x)', 'cos(x)', '-sin(x)', 'tan(x)'],
            correct: 1
          }
        ]
      },
      {
        id: 4,
        title: 'World History & CS',
        questions: [
          {
            id: 8,
            text: 'In which year did World War II end?',
            options: ['1943', '1944', '1945', '1946'],
            correct: 2
          },
          {
            id: 9,
            text: 'What does "CPU" stand for in computing?',
            options: ['Central Processing Unit', 'Core Processing Utility', 'Central Program Unit', 'Computer Processing Unit'],
            correct: 0
          },
          {
            id: 10,
            text: 'Which data structure operates on a Last-In-First-Out (LIFO) principle?',
            options: ['Queue', 'Linked List', 'Stack', 'Tree'],
            correct: 2
          }
        ]
      }
    ];
  });

  const [activeQuiz, setActiveQuiz] = useState(null);
  const [isTakingQuiz, setIsTakingQuiz] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // New Quiz / Question State
  const [newQuizTitle, setNewQuizTitle] = useState('');
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '']);
  const [correctOptionIdx, setCorrectOptionIdx] = useState(0);

  useEffect(() => {
    localStorage.setItem('study_quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  const addQuiz = (e) => {
    e.preventDefault();
    if (!newQuizTitle.trim()) return;
    const newQuiz = { id: Date.now(), title: newQuizTitle, questions: [] };
    setQuizzes([...quizzes, newQuiz]);
    setNewQuizTitle('');
  };

  const deleteQuiz = (id) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
    if (activeQuiz?.id === id) setActiveQuiz(null);
  };

  const updateOption = (idx, value) => {
    const opts = [...newOptions];
    opts[idx] = value;
    setNewOptions(opts);
  };

  const addQuestion = (e) => {
    e.preventDefault();
    if (!newQuestionText.trim() || newOptions.some(opt => !opt.trim())) {
      return alert('Please fill out the question and all options.');
    }
    
    const newQuestion = { 
      id: Date.now(), 
      text: newQuestionText, 
      options: [...newOptions], 
      correct: correctOptionIdx 
    };

    const updatedQuizzes = quizzes.map(q => {
      if (q.id === activeQuiz.id) {
        const updated = { ...q, questions: [...q.questions, newQuestion] };
        setActiveQuiz(updated);
        return updated;
      }
      return q;
    });

    setQuizzes(updatedQuizzes);
    setNewQuestionText('');
    setNewOptions(['', '', '', '']);
    setCorrectOptionIdx(0);
  };

  const startQuiz = (quiz) => {
    if (quiz.questions.length === 0) return alert('Add questions to the quiz first!');
    setActiveQuiz(quiz);
    setIsTakingQuiz(true);
    setCurrentQuestionIdx(0);
    setScore(0);
    setQuizFinished(false);
  };

  const handleAnswer = (selectedIdx) => {
    if (selectedIdx === activeQuiz.questions[currentQuestionIdx].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestionIdx + 1 < activeQuiz.questions.length) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const exitQuiz = () => {
    setIsTakingQuiz(false);
    setQuizFinished(false);
  };

  return (
    <div className="quiz-container animate-fade-in">
      <header className="page-header">
        <h1>Quiz Maker</h1>
        <p className="subtitle">Test your knowledge with custom quizzes.</p>
      </header>

      {isTakingQuiz ? (
        <div className="taking-quiz-mode glass-panel">
          {quizFinished ? (
            <div className="quiz-results">
              <h2>Quiz Completed!</h2>
              <div className="score-display">
                <span className="score-number">{score}</span>
                <span className="score-total">/ {activeQuiz.questions.length}</span>
              </div>
              <p>You scored {Math.round((score / activeQuiz.questions.length) * 100)}%</p>
              <button className="btn-primary" onClick={exitQuiz}>Back to Quizzes</button>
            </div>
          ) : (
            <div className="quiz-question-container">
              <div className="quiz-progress">
                Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
              </div>
              <h2 className="question-text">{activeQuiz.questions[currentQuestionIdx].text}</h2>
              <div className="options-grid">
                {activeQuiz.questions[currentQuestionIdx].options.map((opt, idx) => (
                  <button 
                    key={idx} 
                    className="btn-option" 
                    onClick={() => handleAnswer(idx)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button className="btn-secondary exit" onClick={exitQuiz}>Exit Quiz</button>
            </div>
          )}
        </div>
      ) : (
        <div className="quizzes-view">
          <div className="quizzes-sidebar glass-panel">
            <h2>Your Quizzes</h2>
            <form onSubmit={addQuiz} className="add-quiz-form">
              <input 
                type="text" 
                placeholder="New Quiz Title..." 
                value={newQuizTitle}
                onChange={(e) => setNewQuizTitle(e.target.value)}
              />
              <button type="submit"><Plus size={18} /></button>
            </form>

            <div className="quizzes-list">
              {quizzes.map(quiz => (
                <div 
                  key={quiz.id} 
                  className={`quiz-item ${activeQuiz?.id === quiz.id ? 'active' : ''}`}
                  onClick={() => setActiveQuiz(quiz)}
                >
                  <div className="quiz-info">
                    <span className="quiz-title">{quiz.title}</span>
                    <span className="quiz-count">{quiz.questions.length} Qs</span>
                  </div>
                  <div className="quiz-actions" onClick={e => e.stopPropagation()}>
                    <button className="btn-icon play" onClick={() => startQuiz(quiz)}>
                      <Play size={16} />
                    </button>
                    <button className="btn-icon delete" onClick={() => deleteQuiz(quiz.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="quiz-editor glass-panel">
            {activeQuiz ? (
              <>
                <div className="editor-header">
                  <h2>{activeQuiz.title}</h2>
                  <button className="btn-primary" onClick={() => startQuiz(activeQuiz)}>
                    <Play size={18} /> Take Quiz
                  </button>
                </div>

                <form onSubmit={addQuestion} className="add-question-form glass-panel">
                  <h3>Add Question</h3>
                  <input 
                    type="text" 
                    placeholder="Enter question text..." 
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    className="question-input"
                  />
                  <div className="options-inputs">
                    {newOptions.map((opt, idx) => (
                      <div key={idx} className="option-row">
                        <input 
                          type="radio" 
                          name="correctOption" 
                          checked={correctOptionIdx === idx}
                          onChange={() => setCorrectOptionIdx(idx)}
                          title="Mark as correct answer"
                        />
                        <input 
                          type="text" 
                          placeholder={`Option ${idx + 1}`} 
                          value={opt}
                          onChange={(e) => updateOption(idx, e.target.value)}
                          className={correctOptionIdx === idx ? 'correct-input' : ''}
                        />
                      </div>
                    ))}
                  </div>
                  <button type="submit" className="btn-primary">Add Question</button>
                </form>

                <div className="questions-list">
                  {activeQuiz.questions.map((q, idx) => (
                    <div key={q.id} className="question-item">
                      <h4>{idx + 1}. {q.text}</h4>
                      <ul className="options-display">
                        {q.options.map((opt, optIdx) => (
                          <li key={optIdx} className={q.correct === optIdx ? 'correct-ans' : ''}>
                            {opt} {q.correct === optIdx && <CheckCircle size={14} />}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-editor">
                <p>Select a quiz to edit or create a new one.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizMaker;
