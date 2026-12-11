import React from "react";
import { type Database, type QueryExecResult } from "sql.js";
import { useSQLJs } from "../../SQLJsContext";

type UseSqlExerciseOptions = {
  setupSql: string;
};

export type UseSqlExerciseResult = {
  isReady: boolean;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  results: QueryExecResult[];
  error: string | null;
  runQuery: () => void;
  reset: () => void;
};

function useSqlExercise({
  setupSql,
}: UseSqlExerciseOptions): UseSqlExerciseResult {
  const SQL = useSQLJs();
  const databaseRef = React.useRef<Database | null>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<QueryExecResult[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const reset = React.useCallback(() => {
    let database: Database | null = null;

    try {
      database = new SQL.Database();
      database.run(setupSql);
    } catch (err) {
      database?.close();
      setIsReady(false);
      setResults([]);
      setError(String(err));
      return;
    }

    databaseRef.current?.close();
    databaseRef.current = database;
    setIsReady(true);
    setQuery("");
    setResults([]);
    setError(null);
  }, [SQL, setupSql]);

  React.useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) reset();
    });

    return () => {
      cancelled = true;
      databaseRef.current?.close();
      databaseRef.current = null;
    };
  }, [reset]);

  function runQuery() {
    const database = databaseRef.current;
    if (!database) return;

    try {
      setResults(database.exec(query));
      setError(null);
    } catch (err) {
      setResults([]);
      setError(String(err));
    }
  }

  return { isReady, query, setQuery, results, error, runQuery, reset };
}

export default useSqlExercise;
