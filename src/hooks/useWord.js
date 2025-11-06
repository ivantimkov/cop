import { useState, useEffect } from "react";

const WORDS = ["REACT", "PROGRAM", "JAVASCRIPT", "HANGMAN", "COMPONENT"];

export function useWord() {
  const [word, setWord] = useState("");

  useEffect(() => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setWord(randomWord);
  }, []);

  return { word };
}
