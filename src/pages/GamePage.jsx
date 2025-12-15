import { useState, useEffect, useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";
import { useWord } from "../hooks/useWord";
import { useGameLogic } from "../hooks/useGameLogic";
import { useKeyboard } from "../hooks/useKeyboard";

import HangmanFigure from "../components/HangmanFigure";
import WordPlaceholder from "../components/WordPlaceholder";
import Keyboard from "../components/Keyboard";
import Button from "../components/Button";

import styles from "./GamePage.module.css";

export default function GamePage({ onFinish }) {
  const { settings } = useContext(SettingsContext);
  const { word } = useWord({ elements: settings.elements });

  const {
    guessedLetters,
    wrongLetters,
    handleGuess,
    isWinner,
    isLoser,
    attemptsLeft,
  } = useGameLogic(word, { difficulty: settings.difficulty });

  const { onKeyPress } = useKeyboard(handleGuess);

  const totalTime = settings.speed * 10;
  const [timeLeft, setTimeLeft] = useState(totalTime);

  useEffect(() => {
    if (isWinner || isLoser) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isWinner, isLoser]);

  useEffect(() => {
    if (timeLeft <= 0) finishGame("Час вичерпано!");
  }, [timeLeft]);

  const finishGame = (message) => {
    onFinish?.({
      message,
      word,
      attemptsLeft,
      wrongCount: wrongLetters.length,
      timeLeft,
      timeUsed: totalTime - timeLeft,
      difficulty: settings.difficulty,
      elements: settings.elements,
    });
  };

  useEffect(() => {
    if (isWinner) finishGame("Перемога!");
    if (isLoser) finishGame("Поразка!");
  }, [isWinner, isLoser]);

useEffect(() => {
  const handler = (e) => onKeyPress(e);
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}, [onKeyPress]); 


  if (!word) return <p>Завантаження...</p>;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>

        <div className={styles.topInfo}>
          <span>⏱ {timeLeft} c</span>
          <span>❤️ {attemptsLeft}</span>
        </div>

        <HangmanFigure errors={wrongLetters.length} />

        <WordPlaceholder word={word} guessedLetters={guessedLetters} />

        <Keyboard
          onGuess={handleGuess}
          guessed={guessedLetters}
          wrong={wrongLetters}
        />

        <Button className={styles.exitBtn} onClick={() => finishGame("Гру завершено")}>
          Завершити гру
        </Button>

      </div>
    </div>
  );
}
