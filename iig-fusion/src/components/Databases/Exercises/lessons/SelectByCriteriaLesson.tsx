import useSqlExercise from "../hooks/useSqlExercise";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import styles from "../components/ExerciseControls.module.scss";

function SelectByCriteriaLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Filter rows using a criterion</h1>
      <p>
        The <code>items</code> table has five fields: <code>item_id</code>,{" "}
        <code>name</code>, <code>category</code>, <code>price</code> and{" "}
        <code>stock</code>.
      </p>
      <p>
        Write a query to return every item whose <code>category</code> is{" "}
        <code>Stationery</code>. Use a single criterion to filter the rows.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default SelectByCriteriaLesson;
