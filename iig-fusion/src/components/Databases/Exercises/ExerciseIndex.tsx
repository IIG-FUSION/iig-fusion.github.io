import { Link } from "react-router";
import SQL_EXERCISES from "./exerciseCatalog";
import { useExerciseProgress } from "./hooks/ExerciseProgressContext";
import styles from "./ExerciseIndex.module.scss";

function ExerciseIndex() {
  const { drafts, completed, toggleCompleted, clearProgress, storageError } =
    useExerciseProgress();
  const hasProgress =
    Object.keys(drafts).length > 0 ||
    completed.length > 0 ||
    storageError !== null;

  function handleClearProgress() {
    if (
      window.confirm(
        "Clear all saved SQL drafts and completion marks from this browser?",
      )
    ) {
      clearProgress();
    }
  }

  return (
    <main>
      <h1>SQL Exercises</h1>
      <p>Practise writing SQL queries against a small sample database.</p>
      <p>
        Query drafts and completion marks are saved in this browser only. They
        are not synced across devices.
      </p>
      <ul className={styles.exerciseList}>
        {SQL_EXERCISES.map(({ slug, title, description }) => (
          <li className={styles.exerciseItem} key={slug}>
            <div className={styles.exerciseDetails}>
              <Link
                className={styles.exerciseTitle}
                to={`/databases/exercises/${slug}`}
              >
                {title}
              </Link>
              <p className={styles.exerciseDescription}>{description}</p>
            </div>
            <label className={styles.completion}>
              <input
                className={styles.checkbox}
                type="checkbox"
                checked={completed.includes(slug)}
                onChange={() => toggleCompleted(slug)}
                aria-label={`Mark ${title} as completed`}
              />{" "}
              <span>Completed</span>
            </label>
          </li>
        ))}
      </ul>
      <button
        className={styles.clearButton}
        type="button"
        onClick={handleClearProgress}
        disabled={!hasProgress}
      >
        Clear saved progress
      </button>
    </main>
  );
}

export default ExerciseIndex;
