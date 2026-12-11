import ExerciseBackLink from "../components/ExerciseBackLink";
import SqlExerciseWorkbench from "../components/SqlExerciseWorkbench";
import JOIN_SETUP_SQL from "../sql/joinSetupSql";
import useSqlExercise from "../hooks/useSqlExercise";
import styles from "../components/ExerciseControls.module.scss";

function JoinTablesLesson() {
  const exercise = useSqlExercise({ setupSql: JOIN_SETUP_SQL });

  return (
    <main className={styles.lesson}>
      <ExerciseBackLink />
      <h1>Join customers and orders</h1>
      <p>
        The <code>customers</code> table and the <code>orders</code> table are
        related by <code>customer_id</code>. In <code>orders</code>, it refers
        to the matching <code>customer_id</code> in <code>customers</code>.
      </p>
      <p>
        Write a query to return each customer's <code>name</code>, the{" "}
        <code>order_id</code> and the <code>total</code> for every order.
      </p>
      <SqlExerciseWorkbench {...exercise} />
    </main>
  );
}

export default JoinTablesLesson;
