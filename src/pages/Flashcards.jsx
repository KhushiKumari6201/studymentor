import React, { useState, useEffect } from 'react';
import { Plus, Play, Trash2, Edit2, ChevronLeft, ChevronRight } from 'lucide-react';
import './Flashcards.css';

const Flashcards = () => {
  const [decks, setDecks] = useState(() => {
    const saved = localStorage.getItem('study_decks');
    return saved ? JSON.parse(saved) : [
      { 
        id: 1, 
        title: 'Biology Chapter 4', 
        cards: [
          { id: 1, front: 'Mitochondria', back: 'Powerhouse of the cell' },
          { id: 2, front: 'Nucleus', back: 'Contains genetic material' }
        ] 
      }
    ];
  });

  const [activeDeck, setActiveDeck] = useState(null);
  const [isStudying, setIsStudying] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // New Deck State
  const [newDeckTitle, setNewDeckTitle] = useState('');
  
  // New Card State
  const [newCardFront, setNewCardFront] = useState('');
  const [newCardBack, setNewCardBack] = useState('');

  useEffect(() => {
    localStorage.setItem('study_decks', JSON.stringify(decks));
  }, [decks]);

  const addDeck = (e) => {
    e.preventDefault();
    if (!newDeckTitle.trim()) return;
    const newDeck = { id: Date.now(), title: newDeckTitle, cards: [] };
    setDecks([...decks, newDeck]);
    setNewDeckTitle('');
  };

  const deleteDeck = (id) => {
    setDecks(decks.filter(d => d.id !== id));
    if (activeDeck?.id === id) setActiveDeck(null);
  };

  const addCard = (e) => {
    e.preventDefault();
    if (!newCardFront.trim() || !newCardBack.trim()) return;
    
    const updatedDecks = decks.map(d => {
      if (d.id === activeDeck.id) {
        const newCard = { id: Date.now(), front: newCardFront, back: newCardBack };
        const updatedDeck = { ...d, cards: [...d.cards, newCard] };
        setActiveDeck(updatedDeck);
        return updatedDeck;
      }
      return d;
    });
    setDecks(updatedDecks);
    setNewCardFront('');
    setNewCardBack('');
  };

  const startStudying = (deck) => {
    if (deck.cards.length === 0) return alert('Add some cards first!');
    setActiveDeck(deck);
    setIsStudying(true);
    setCurrentCardIndex(0);
    setIsFlipped(false);
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % activeDeck.cards.length);
    }, 150); // wait for flip animation before changing content
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev - 1 + activeDeck.cards.length) % activeDeck.cards.length);
    }, 150);
  };

  return (
    <div className="flashcards-container animate-fade-in">
      <header className="page-header">
        <h1>Flashcards</h1>
        <p className="subtitle">Master your subjects with active recall.</p>
      </header>

      {isStudying ? (
        <div className="study-mode">
          <button className="btn-back" onClick={() => setIsStudying(false)}>
            <ChevronLeft size={20} /> Back to Decks
          </button>
          
          <div className="study-progress">
            Card {currentCardIndex + 1} of {activeDeck.cards.length}
          </div>

          <div className="flashcard-wrapper" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
              <div className="flashcard-face front">
                <h3>{activeDeck.cards[currentCardIndex].front}</h3>
                <p className="flip-hint">Click to flip</p>
              </div>
              <div className="flashcard-face back">
                <h3>{activeDeck.cards[currentCardIndex].back}</h3>
              </div>
            </div>
          </div>

          <div className="study-controls">
            <button className="btn-nav" onClick={prevCard}><ChevronLeft size={24} /></button>
            <button className="btn-nav" onClick={nextCard}><ChevronRight size={24} /></button>
          </div>
        </div>
      ) : (
        <div className="decks-view">
          <div className="decks-sidebar glass-panel">
            <h2>Your Decks</h2>
            <form onSubmit={addDeck} className="add-deck-form">
              <input 
                type="text" 
                placeholder="New Deck Title..." 
                value={newDeckTitle}
                onChange={(e) => setNewDeckTitle(e.target.value)}
              />
              <button type="submit"><Plus size={18} /></button>
            </form>
            
            <div className="decks-list">
              {decks.map(deck => (
                <div 
                  key={deck.id} 
                  className={`deck-item ${activeDeck?.id === deck.id ? 'active' : ''}`}
                  onClick={() => setActiveDeck(deck)}
                >
                  <div className="deck-info">
                    <span className="deck-title">{deck.title}</span>
                    <span className="deck-count">{deck.cards.length} cards</span>
                  </div>
                  <div className="deck-actions" onClick={e => e.stopPropagation()}>
                    <button className="btn-icon" onClick={() => startStudying(deck)}>
                      <Play size={16} />
                    </button>
                    <button className="btn-icon delete" onClick={() => deleteDeck(deck.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="deck-editor glass-panel">
            {activeDeck ? (
              <>
                <div className="editor-header">
                  <h2>{activeDeck.title}</h2>
                  <button className="btn-primary" onClick={() => startStudying(activeDeck)}>
                    <Play size={18} /> Study Deck
                  </button>
                </div>

                <form onSubmit={addCard} className="add-card-form">
                  <input 
                    type="text" 
                    placeholder="Front (Question/Term)" 
                    value={newCardFront}
                    onChange={(e) => setNewCardFront(e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="Back (Answer/Definition)" 
                    value={newCardBack}
                    onChange={(e) => setNewCardBack(e.target.value)}
                  />
                  <button type="submit" className="btn-primary">Add Card</button>
                </form>

                <div className="cards-list">
                  {activeDeck.cards.map(card => (
                    <div key={card.id} className="card-item">
                      <div className="card-content">
                        <strong>Q:</strong> {card.front}
                      </div>
                      <div className="card-content">
                        <strong>A:</strong> {card.back}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-editor">
                <p>Select a deck to view and edit cards, or create a new one.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Flashcards;
