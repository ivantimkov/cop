export default function Keyboard() {
  const letters = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ".split("");

  return (
    <div className="keyboard">
      {letters.map((l) => (
        <button key={l} className="key">
          {l}
        </button>
      ))}
    </div>
  );
}
