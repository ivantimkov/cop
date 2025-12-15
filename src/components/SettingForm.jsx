import React, { useContext } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { SettingsContext } from '../context/SettingsContext';
import Button from "./Button";
import styles from './SettingForm.module.css';

const Schema = Yup.object().shape({
  difficulty: Yup.string().oneOf(['easy','medium','hard']).required('Required'),
  elements: Yup.number().min(4).max(12).required('Required'),
  speed: Yup.number().min(1).max(5).required('Required')
});

export default function SettingsForm({ onClose }) {
  const { settings, setSettings } = useContext(SettingsContext);

  return (
    <div className={styles.card}>
      <h3>Налаштування гри</h3>

      <Formik
        initialValues={settings}
        validationSchema={Schema}
        onSubmit={(values) => {
          setSettings(values);
          onClose?.();
        }}
      >
        {({ values }) => (
          <Form>

            <div className={styles.fieldGroup}>
              <label>Рівень складності</label>
              <Field as="select" name="difficulty">
                <option value="easy">Легкий</option>
                <option value="medium">Середній</option>
                <option value="hard">Важкий</option>
              </Field>
              <ErrorMessage name="difficulty" component="div" className={styles.err} />
            </div>

            <div className={styles.fieldGroup}>
              <label>Кількість елементів</label>
              <Field type="number" name="elements" min="4" max="12" />
              <ErrorMessage name="elements" component="div" className={styles.err} />
            </div>

            <div className={styles.fieldGroup}>
              <label>Швидкість (1–5)</label>
              <Field type="range" name="speed" min="1" max="5" />
              <div className={styles.rangeOutput}>{values.speed}</div>
              <ErrorMessage name="speed" component="div" className={styles.err} />
            </div>

            <div className={styles.buttons}>
              <Button type="submit">Зберегти</Button>
              <Button type="button" onClick={onClose}>Скасувати</Button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
}
