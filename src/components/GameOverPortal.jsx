import React from 'react';
import ReactDOM from 'react-dom';
import styles from './GameOverPortal.module.css';

export default function GameOverPortal({ isOpen, onClose, onNext, stats }) {
  if (!isOpen) return null;

  const modal = (
    <div className={styles.backdrop}>
      <div className={styles.card}>
        <h2 className={styles.title}>Гра завершена</h2>
        <p className={styles.result}>Результати: {stats?.message || '—'}</p>
        <div className={styles.buttons}>
          <button className={styles.buttonPrimary} onClick={() => { onNext?.(); onClose?.(); }}>
            Наступний тур
          </button>
          <button className={styles.buttonSecondary} onClick={() => onClose?.()}>
            Почати заново
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modal, document.body);
}
