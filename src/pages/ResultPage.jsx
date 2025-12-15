import Button from "../components/Button";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import styles from "./ResultPage.module.css";

export default function ResultPage({ result, onRestart }) {
  const navigate = useNavigate();
  const { userId } = useParams();

  useEffect(() => {
    if (!result) {
      navigate(userId ? `/user/${userId}` : "/");
    }
  }, [result, navigate, userId]);

  if (!result) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2 className={styles.title}>{result.message}</h2>

        <div className={styles.stats}>
          <p><b>Слово:</b> {result.word}</p>
          <p><b>Помилок:</b> {result.wrongCount}</p>
          <p><b>Витрачено часу:</b> {result.timeUsed} сек</p>
          <p><b>Спроб залишилось:</b> {result.attemptsLeft}</p>
        </div>

        <div className={styles.buttons}>
          <Button onClick={onRestart}>
            🔄 Наступне слово
          </Button>

          <Button onClick={() => navigate(`/user/${userId}`)}>
            🏠 Головне меню
          </Button>
        </div>
      </div>
    </div>
  );
}
