import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import useSqlExercise from "../hooks/useSqlExercise";
import styles from "../components/ExerciseControls.module.scss";

function OrderByLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Sort query results</h1>
      <p>
        Write a query to return the <code>name</code> and <code>price</code> of
        every item, ordered from most expensive to least expensive.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default OrderByLesson;
