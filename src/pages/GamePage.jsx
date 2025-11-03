import HangmanFigure from "../components/HangmanFigure";
import WordPlaceholder from "../components/WordPlaceholder";
import Keyboard from "../components/Keyboard";
import Button from "../components/Button";

export default function GamePage({ onFinish }) {
  return (
    <div className="page game-page">
      <HangmanFigure />
      <WordPlaceholder />
      <Keyboard />
      <Button onClick={onFinish}>Завершити гру</Button>
    </div>
  );
}
