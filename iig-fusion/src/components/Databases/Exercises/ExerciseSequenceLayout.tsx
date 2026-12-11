import { Outlet } from "react-router";
import ExerciseNavigation from "./components/ExerciseNavigation";

function ExerciseSequenceLayout() {
  return (
    <>
      <ExerciseNavigation />
      <Outlet />
    </>
  );
}

export default ExerciseSequenceLayout;
