import useSqlExercise from "../hooks/useSqlExercise";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import styles from "../components/ExerciseControls.module.scss";

function SelectColumnsLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Select specific columns</h1>
      <p>
        The <code>items</code> table has five fields: <code>item_id</code>,{" "}
        <code>name</code>, <code>category</code>, <code>price</code> and{" "}
        <code>stock</code>.
      </p>
      <p>
        Write a query that returns only the <code>name</code> and{" "}
        <code>category</code> fields from every row in <code>items</code>.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default SelectColumnsLesson;
