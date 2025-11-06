import { useCallback } from "react";

export function useKeyboard(handleGuess) {
  const onKeyPress = useCallback(
    (event) => {
      const letter = event.key.toUpperCase();
      if (letter.match(/^[A-Z]$/)) {
        handleGuess(letter);
      }
    },
    [handleGuess]
  );

  return { onKeyPress };
}
