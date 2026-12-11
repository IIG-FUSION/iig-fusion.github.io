import React from "react";
import { useLocation } from "react-router";
import { type Database, type QueryExecResult } from "sql.js";
import { useSQLJs } from "../../SQLJsContext";
import { useExerciseProgress } from "./ExerciseProgressContext";

type UseSqlExerciseOptions = {
  setupSql: string;
};

export type UseSqlExerciseResult = {
  isReady: boolean;
  query: string;
  setQuery: (query: string) => void;
  results: QueryExecResult[];
  error: string | null;
  hasRun: boolean;
  runQuery: () => void;
  reset: () => void;
};

function getExerciseSlug(pathname: string): string {
  const pathSegments = pathname.split("/").filter(Boolean);
  const slug = pathSegments[pathSegments.length - 1];
  if (!slug) {
    throw new Error("useSqlExercise must be used on an exercise route");
  }
  return slug;
}

function useSqlExercise({
  setupSql,
}: UseSqlExerciseOptions): UseSqlExerciseResult {
  const { pathname } = useLocation();
  const exerciseSlug = getExerciseSlug(pathname);
  const { drafts, saveDraft } = useExerciseProgress();
  const SQL = useSQLJs();
  const databaseRef = React.useRef<Database | null>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [query, setQueryState] = React.useState(
    () => drafts[exerciseSlug] ?? "",
  );
  const [results, setResults] = React.useState<QueryExecResult[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [hasRun, setHasRun] = React.useState(false);

  const setQuery = React.useCallback(
    (nextQuery: string) => {
      setQueryState(nextQuery);
      saveDraft(exerciseSlug, nextQuery);
    },
    [exerciseSlug, saveDraft],
  );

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
      setHasRun(false);
      return;
    }

    databaseRef.current?.close();
    databaseRef.current = database;
    setIsReady(true);
    setResults([]);
    setError(null);
    setHasRun(false);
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

    setHasRun(true);
    if (!query.trim()) {
      setResults([]);
      setError("Enter a SQL query before running it.");
      return;
    }

    try {
      setResults(database.exec(query));
      setError(null);
    } catch (err) {
      setResults([]);
      setError(String(err));
    }
  }

  return {
    isReady,
    query,
    setQuery,
    results,
    error,
    hasRun,
    runQuery,
    reset,
  };
}

export default useSqlExercise;
