import { Link } from "react-router";
import SQL_EXERCISES from "./exerciseCatalog";

function ExerciseIndex() {
  return (
    <main>
      <h1>SQL Exercises</h1>
      <p>Practise writing SQL queries against a small sample database.</p>
      <ul>
        {SQL_EXERCISES.map(({ slug, title, description }) => (
          <li key={slug}>
            <Link to={`/databases/exercises/${slug}`}>{title}</Link>
            {` — ${description}`}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default ExerciseIndex;
