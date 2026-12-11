import { Outlet } from "react-router";
import { useExerciseProgress } from "./hooks/ExerciseProgressContext";

function ExerciseProgressLayout() {
  const { storageError } = useExerciseProgress();

  return (
    <>
      {storageError && <p role="alert">{storageError}</p>}
      <Outlet />
    </>
  );
}

export default ExerciseProgressLayout;
