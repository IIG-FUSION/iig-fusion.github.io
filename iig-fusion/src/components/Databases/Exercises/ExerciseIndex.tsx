import { Link } from "react-router";

function ExerciseIndex() {
  return (
    <main>
      <h1>SQL Exercises</h1>
      <p>Practise writing SQL queries against a small sample database.</p>
      <ul>
        <li>
          <Link to="/databases/exercises/select-columns">
            Select specific columns
          </Link>
          {" — choose which fields to return from a table."}
        </li>
        <li>
          <Link to="/databases/exercises/select-by-criteria">
            Filter rows using a criterion
          </Link>
          {" — use a condition to choose which rows to return."}
        </li>
        <li>
          <Link to="/databases/exercises/filter-by-number">
            Filter by number
          </Link>
          {" — compare a numeric field against a value."}
        </li>
        <li>
          <Link to="/databases/exercises/multiple-criteria">
            Filter using two criteria
          </Link>
          {" — combine conditions that must both be true."}
        </li>
        <li>
          <Link to="/databases/exercises/order-by">Sort query results</Link>
          {" — order rows by a field."}
        </li>
        <li>
          <Link to="/databases/exercises/group-by">Count items by category</Link>
          {" — count rows in groups."}
        </li>
        <li>
          <Link to="/databases/exercises/join-tables">
            Join customers and orders
          </Link>
          {" — combine related rows from two tables."}
        </li>
      </ul>
    </main>
  );
}

export default ExerciseIndex;
