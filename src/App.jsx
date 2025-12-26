import React from 'react'
import GameHeader from './components/GameHeader'
import Card from './components/Card';
import WinMessage from './components/WinMessage';
import { useState, useEffect } from 'react';

const cardValues = [
  "🍎",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];

const initializeGame = () => {

  // SHUFFLE THE CARDS (Fisher-Yates shuffle)
  const shuffledValues = [...cardValues];
  for (let i = shuffledValues.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledValues[i], shuffledValues[j]] = [shuffledValues[j], shuffledValues[i]];
  }

  return shuffledValues.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false
  }));
};

function App() {
  const [cards, setCards] = useState(() => initializeGame());
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flippedCards.length < 2) return;

    const [firstCardId, secondCardId] = flippedCards;
    const firstCard = cards.find((c) => c.id === firstCardId);
    const secondCard = cards.find((c) => c.id === secondCardId);

    if (firstCard.value === secondCard.value) {
      // It's a match
      setScore((prev) => prev + 1);
      setMatchedCards((prev) => [...prev, firstCard.id, secondCard.id]);
      setCards((prevCards) =>
        prevCards.map((c) => {
          if (c.id === firstCard.id || c.id === secondCard.id) {
            return { ...c, isMatched: true };
          }
          return c;
        })
      );
      setFlippedCards([]);
    } else {
      // Not a match, flip them back after a delay
      setTimeout(() => {
        setCards((prevCards) =>
          prevCards.map((c) => {
            if (c.id === firstCard.id || c.id === secondCard.id) {
              return { ...c, isFlipped: false };
            }
            return c;
          })
        );
        setFlippedCards([]);
      }, 1000);
    }
  }, [flippedCards, cards]);

  const handleCardClick = (clickedCard) => {
    // Prevent clicking if 2 cards are already open, or the card is already flipped/matched
    if (flippedCards.length === 2 || clickedCard.isFlipped || clickedCard.isMatched) return;

    // A "move" is completed when the second card is flipped.
    if (flippedCards.length === 1) {
      setMoves((prev) => prev + 1);
    }

    setCards((prevCards) =>
      prevCards.map((c) => {
        if (c.id === clickedCard.id) {
          return { ...c, isFlipped: true };
        }
        return c;
      })
    );

    setFlippedCards((prev) => [...prev, clickedCard.id]);
  };

  const isGameWon = matchedCards.length > 0 && matchedCards.length === cardValues.length;

  return (
    <div>
      <div className='app'>
        <GameHeader score={score} moves={moves} onReset={() => {
          setCards(initializeGame());
          setFlippedCards([]);
          setMatchedCards([]);
          setScore(0);
          setMoves(0);
        }} />
        {isGameWon ? (
          <WinMessage moves={moves} />
        ) : (
          <div className='cards-grid'>
            {cards.map((card) => (<Card key={card.id} card={card} onClick={handleCardClick} />))}
          </div>
        )}
      </div>
    </div>
  )

}

export default App