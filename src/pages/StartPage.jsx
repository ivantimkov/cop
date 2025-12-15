import Button from "../components/Button";
import { useParams } from "react-router-dom";
import styles from "./StartPage.module.css";

export default function StartPage({ onStart, onOpenSettings }) {
  const { userId } = useParams();

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Hangman</h1>

        <p className={styles.userInfo}>
          Користувач ID: <b>{userId}</b>
        </p>

        <div className={styles.buttons}>
          <Button className={styles.button} onClick={onStart}>
            🎮 Почати гру
          </Button>

          <Button className={styles.buttonSecondary} onClick={onOpenSettings}>
            ⚙ Налаштування
          </Button>
        </div>
      </div>
    </div>
  );
}
