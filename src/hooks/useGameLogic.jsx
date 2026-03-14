import { useState } from "react";

const initialCardValues = ["🍎", "🍌", "🍇", "🍊", "🍓", "🥝", "🍑", "🍒", "🍎", "🍌", "🍇", "🍊", "🍓", "🥝", "🍑", "🍒"];

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getInitialCards() {
  const shuffled = shuffleArray(initialCardValues);
  return shuffled.map((value, index) => ({
    id: index,
    value: value,
    isFlipped: false,
    isMatched: false,
  }));
}

export function useGameLogic() {
  const [cards, setCards] = useState(getInitialCards);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const initializeGame = () => {
    setCards(getInitialCards());
    setScore(0);
    setMoves(0);
    setFlippedCards([]);
    setMatchedCards([]);
    setIsLocked(false);
  };

  const handleCardClick = (clickedCard) => {
    if (isLocked || clickedCard.isFlipped || clickedCard.isMatched || flippedCards.length === 2) {
      return;
    }

    const newCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlippedCards = [...flippedCards, clickedCard.id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      setIsLocked(true);

      const firstCardId = newFlippedCards[0];
      const secondCardId = newFlippedCards[1];
      const firstCard = newCards.find((c) => c.id === firstCardId);
      const secondCard = newCards.find((c) => c.id === secondCardId);

      if (firstCard.value === secondCard.value) {
        setScore((prev) => prev + 1);
        setMatchedCards((prev) => [...prev, firstCard.id, secondCard.id]);
        
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCardId || c.id === secondCardId
                ? { ...c, isMatched: true }
                : c
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCardId || c.id === secondCardId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  const isGameComplete = matchedCards.length === initialCardValues.length;

  return { cards, score, moves, initializeGame, handleCardClick, isGameComplete };
}