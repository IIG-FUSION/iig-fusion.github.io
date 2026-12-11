import React from "react";

type ExerciseProgress = {
  drafts: Record<string, string>;
  completed: string[];
};

type StoredExerciseProgress = ExerciseProgress & {
  version: 1;
};

type ExerciseProgressState = {
  progress: ExerciseProgress;
  storageError: string | null;
};

export type ExerciseProgressContextValue = ExerciseProgress & {
  storageError: string | null;
  saveDraft: (slug: string, query: string) => void;
  toggleCompleted: (slug: string) => void;
  clearProgress: () => void;
};

const STORAGE_KEY = "iig-fusion:sql-exercises";
const STORAGE_VERSION = 1;

const ExerciseProgressContext =
  React.createContext<ExerciseProgressContextValue | null>(null);

function createEmptyProgress(): ExerciseProgress {
  return { drafts: {}, completed: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringRecord(value: unknown): value is Record<string, string> {
  return (
    isRecord(value) &&
    Object.values(value).every((item) => typeof item === "string")
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isStoredExerciseProgress(
  value: unknown,
): value is StoredExerciseProgress {
  return (
    isRecord(value) &&
    value.version === STORAGE_VERSION &&
    isStringRecord(value.drafts) &&
    isStringArray(value.completed)
  );
}

function loadProgress(): ExerciseProgressState {
  if (typeof window === "undefined") {
    return {
      progress: createEmptyProgress(),
      storageError: "Browser storage is unavailable; exercise progress won't persist.",
    };
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return { progress: createEmptyProgress(), storageError: null };
    }

    const parsed: unknown = JSON.parse(stored);
    if (!isStoredExerciseProgress(parsed)) {
      return {
        progress: createEmptyProgress(),
        storageError:
          "Saved exercise progress has an unsupported or invalid format; starting with a blank record.",
      };
    }

    return {
      progress: {
        drafts: parsed.drafts,
        completed: parsed.completed,
      },
      storageError: null,
    };
  } catch (error) {
    return {
      progress: createEmptyProgress(),
      storageError: `Saved exercise progress couldn't be loaded: ${String(error)}`,
    };
  }
}

function saveProgress(progress: ExerciseProgress): string | null {
  if (typeof window === "undefined") {
    return "Browser storage is unavailable; exercise progress won't persist.";
  }

  try {
    const stored: StoredExerciseProgress = {
      ...progress,
      version: STORAGE_VERSION,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    return null;
  } catch (error) {
    return `Exercise progress couldn't be saved in this browser: ${String(error)}`;
  }
}

function removeSavedProgress(): string | null {
  if (typeof window === "undefined") {
    return "Browser storage is unavailable; saved progress may return when it becomes available.";
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  } catch (error) {
    return `Saved progress couldn't be cleared and may return after reloading: ${String(error)}`;
  }
}

function ExerciseProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = React.useState(loadProgress);
  const stateRef = React.useRef(state);

  const commitProgress = React.useCallback((progress: ExerciseProgress) => {
    const nextState = {
      progress,
      storageError: saveProgress(progress),
    };
    stateRef.current = nextState;
    setState(nextState);
  }, []);

  const saveDraft = React.useCallback(
    (slug: string, query: string) => {
      const currentProgress = stateRef.current.progress;
      if (currentProgress.drafts[slug] === query) return;

      commitProgress({
        ...currentProgress,
        drafts: { ...currentProgress.drafts, [slug]: query },
      });
    },
    [commitProgress],
  );

  const toggleCompleted = React.useCallback(
    (slug: string) => {
      const currentProgress = stateRef.current.progress;
      const completed = new Set(currentProgress.completed);

      if (completed.has(slug)) {
        completed.delete(slug);
      } else {
        completed.add(slug);
      }

      commitProgress({
        ...currentProgress,
        completed: [...completed],
      });
    },
    [commitProgress],
  );

  const clearProgress = React.useCallback(() => {
    const nextState = {
      progress: createEmptyProgress(),
      storageError: removeSavedProgress(),
    };
    stateRef.current = nextState;
    setState(nextState);
  }, []);

  const value = React.useMemo(
    () => ({
      ...state.progress,
      storageError: state.storageError,
      saveDraft,
      toggleCompleted,
      clearProgress,
    }),
    [state, saveDraft, toggleCompleted, clearProgress],
  );

  return (
    <ExerciseProgressContext.Provider value={value}>
      {children}
    </ExerciseProgressContext.Provider>
  );
}

function useExerciseProgress(): ExerciseProgressContextValue {
  const context = React.useContext(ExerciseProgressContext);
  if (!context) {
    throw new Error(
      "useExerciseProgress must be used within an ExerciseProgressProvider",
    );
  }
  return context;
}

export { ExerciseProgressProvider, useExerciseProgress };
