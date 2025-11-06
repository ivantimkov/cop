import { useState, useMemo } from "react";

export function useGameLogic(word) {
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [maxAttempts] = useState(6);

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || wrongLetters.includes(letter)) return;

    if (word.includes(letter)) {
      setGuessedLetters((prev) => [...prev, letter]);
    } else {
      setWrongLetters((prev) => [...prev, letter]);
    }
  };

  const isWinner = useMemo(() => {
    return word && word.split("").every((letter) => guessedLetters.includes(letter));
  }, [guessedLetters, word]);

  const isLoser = useMemo(() => wrongLetters.length >= maxAttempts, [wrongLetters, maxAttempts]);

  return {
    guessedLetters,
    wrongLetters,
    handleGuess,
    isWinner,
    isLoser,
    attemptsLeft: maxAttempts - wrongLetters.length,
  };
}
