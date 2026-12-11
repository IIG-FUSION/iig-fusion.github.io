import { Link, useLocation } from "react-router";
import SQL_EXERCISES from "../exerciseCatalog";
import styles from "./ExerciseNavigation.module.scss";

const EXERCISES_PATH = "/databases/exercises";

function ExerciseNavigation() {
  const { pathname } = useLocation();
  const pathSegments = pathname.split("/").filter(Boolean);
  const currentSlug = pathSegments[pathSegments.length - 1];
  const currentIndex = SQL_EXERCISES.findIndex(
    (exercise) => exercise.slug === currentSlug,
  );

  if (currentIndex === -1) return null;

  const previous = SQL_EXERCISES[currentIndex - 1];
  const next = SQL_EXERCISES[currentIndex + 1];

  return (
    <nav className={styles.navigation} aria-label="SQL exercise sequence">
      <div>
        <Link to={EXERCISES_PATH}>All exercises</Link>
      </div>
      <hr />
      <div className={styles.sequence}>
        {previous && (
          <Link to={`${EXERCISES_PATH}/${previous.slug}`}>
            Previous: {previous.title}
          </Link>
        )}
        <span>
          Exercise {currentIndex + 1} of {SQL_EXERCISES.length}
        </span>
        {next && (
          <Link to={`${EXERCISES_PATH}/${next.slug}`}>Next: {next.title}</Link>
        )}
      </div>
    </nav>
  );
}

export default ExerciseNavigation;
