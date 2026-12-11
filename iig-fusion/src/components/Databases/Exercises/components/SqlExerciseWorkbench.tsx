import { useId } from "react";
import { type QueryExecResult } from "sql.js";
import styles from "./ExerciseControls.module.scss";

type SqlExerciseWorkbenchProps = {
  isReady: boolean;
  query: string;
  setQuery: (query: string) => void;
  results: QueryExecResult[];
  error: string | null;
  hasRun: boolean;
  runQuery: () => void;
  reset: () => void;
};

function SqlExerciseWorkbench({
  isReady,
  query,
  setQuery,
  results,
  error,
  hasRun,
  runQuery,
  reset,
}: SqlExerciseWorkbenchProps) {
  const queryId = useId();

  return (
    <div>
      <label className={styles.queryLabel} htmlFor={queryId}>
        Your SQL query
      </label>
      <textarea
        className={styles.queryInput}
        id={queryId}
        rows={6}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        disabled={!isReady}
        spellCheck={false}
      />
      <div className={styles.actions}>
        <button
          className={`${styles.button} ${styles.primaryButton}`}
          onClick={runQuery}
          disabled={!isReady}
        >
          Run query
        </button>
        <button
          className={`${styles.button} ${styles.secondaryButton}`}
          onClick={reset}
          disabled={!isReady}
        >
          Reset database
        </button>
      </div>

      {error && <p role="alert">{error}</p>}
      {hasRun && !error && results.length === 0 && (
        <p role="status">
          Query ran successfully, but did not return a result table.
        </p>
      )}
      {hasRun &&
        !error &&
        results.length > 0 &&
        results.every((result) => result.values.length === 0) && (
          <p role="status">
            Query ran successfully, but returned no rows. Check that your
            filter values match the data, including spelling.
          </p>
        )}

      {results.map((result, resultIndex) => (
        <table key={resultIndex}>
          <thead>
            <tr>
              {result.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.values.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>
                    {cell === null ? "NULL" : String(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

export default SqlExerciseWorkbench;
