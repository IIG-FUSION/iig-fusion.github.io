import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import ITEMS_SETUP_SQL from "../sql/itemsSetupSql";
import useSqlExercise from "../hooks/useSqlExercise";
import styles from "../components/ExerciseControls.module.scss";

function GroupByLesson() {
  const exercise = useSqlExercise({ setupSql: ITEMS_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Count items by category</h1>
      <p>
        Use <code>COUNT</code> and <code>GROUP BY</code> to return each{" "}
        <code>category</code> and the number of items in it. Give the count
        column the name <code>item_count</code>.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default GroupByLesson;
