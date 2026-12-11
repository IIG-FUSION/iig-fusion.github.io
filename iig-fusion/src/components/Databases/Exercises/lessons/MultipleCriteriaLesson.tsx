import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import useSqlExercise from "../hooks/useSqlExercise";
import styles from "../components/ExerciseControls.module.scss";

function MultipleCriteriaLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Filter using two criteria</h1>
      <p>
        The <code>items</code> table contains a <code>category</code> and a{" "}
        <code>stock</code> value for each item.
      </p>
      <p>
        Return the <code>name</code> and <code>stock</code> for items in the{" "}
        <code>Stationery</code> category that have more than 20 in stock. Both
        conditions must be true.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default MultipleCriteriaLesson;
