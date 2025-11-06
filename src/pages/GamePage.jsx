import { useEffect } from "react";
import HangmanFigure from "../components/HangmanFigure";
import WordPlaceholder from "../components/WordPlaceholder";
import Keyboard from "../components/Keyboard";
import Button from "../components/Button";

import { useWord } from "../hooks/useWord";
import { useGameLogic } from "../hooks/useGameLogic";
import { useKeyboard } from "../hooks/useKeyboard";

export default function GamePage({ onFinish }) {
  const { word } = useWord();
  const { guessedLetters, wrongLetters, handleGuess, isWinner, isLoser, attemptsLeft } = useGameLogic(word);
  const { onKeyPress } = useKeyboard(handleGuess);

  
  useEffect(() => {
    window.addEventListener("keydown", onKeyPress);
    return () => window.removeEventListener("keydown", onKeyPress);
  }, [onKeyPress]);

  if (!word) return <p>Завантаження...</p>;

  return (
    <div className="page game-page">
      <HangmanFigure errors={wrongLetters.length} />
      <WordPlaceholder word={word} guessedLetters={guessedLetters} />
      <Keyboard onLetterClick={handleGuess} disabled={isWinner || isLoser} />
      <p>Спроб залишилось: {attemptsLeft}</p>

      {isWinner && <p className="result win">🎉 Ви перемогли!</p>}
      {isLoser && <p className="result lose">💀 Ви програли! Слово: {word}</p>}

      <Button onClick={onFinish}>Завершити гру</Button>
    </div>
  );
}
