import Button from "../components/Button";

export default function ResultPage({ onRestart }) {
  return (
    <div className="page result-page">
      <h2>Результат гри</h2>
      <p>Тут буде показано результат (перемога або поразка).</p>
      <Button onClick={onRestart}>Грати знову</Button>
    </div>
  );
}
