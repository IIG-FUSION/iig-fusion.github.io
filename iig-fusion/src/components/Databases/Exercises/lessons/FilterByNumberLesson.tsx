import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import useSqlExercise from "../hooks/useSqlExercise";
import styles from "../components/ExerciseControls.module.scss";

function FilterByNumberLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Filter by number</h1>
      <p>
        The <code>items</code> table stores each item's <code>price</code> as a
        number.
      </p>
      <p>
        Write a query to return the <code>name</code> and <code>price</code> of
        items that cost less than 10.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default FilterByNumberLesson;
