import Button from "../components/Button";

export default function StartPage({ onStart }) {
  return (
    <div className="page start-page">
      <h2>Гра "Шибениця"</h2>
      <p>Відгадай слово, відкриваючи його по буквах!</p>
      <Button onClick={onStart}>Почати гру</Button>
    </div>
  );
}
