import type { ComponentType } from "react";
import SelectColumnsLesson from "./lessons/SelectColumnsLesson";
import SelectByCriteriaLesson from "./lessons/SelectByCriteriaLesson";
import FilterByNumberLesson from "./lessons/FilterByNumberLesson";
import MultipleCriteriaLesson from "./lessons/MultipleCriteriaLesson";
import OrderByLesson from "./lessons/OrderByLesson";
import GroupByLesson from "./lessons/GroupByLesson";
import JoinTablesLesson from "./lessons/JoinTablesLesson";

type SqlExercise = {
  slug: string;
  title: string;
  description: string;
  component: ComponentType;
};

const SQL_EXERCISES: SqlExercise[] = [
  {
    slug: "select-columns",
    title: "Select specific columns",
    description: "Choose which fields to return from a table.",
    component: SelectColumnsLesson,
  },
  {
    slug: "select-by-criteria",
    title: "Filter rows using a criterion",
    description: "Use a condition to choose which rows to return.",
    component: SelectByCriteriaLesson,
  },
  {
    slug: "filter-by-number",
    title: "Filter by number",
    description: "Compare a numeric field against a value.",
    component: FilterByNumberLesson,
  },
  {
    slug: "multiple-criteria",
    title: "Filter using two criteria",
    description: "Combine conditions that must both be true.",
    component: MultipleCriteriaLesson,
  },
  {
    slug: "order-by",
    title: "Sort query results",
    description: "Order rows by a field.",
    component: OrderByLesson,
  },
  {
    slug: "group-by",
    title: "Count items by category",
    description: "Count rows in groups.",
    component: GroupByLesson,
  },
  {
    slug: "join-tables",
    title: "Join customers and orders",
    description: "Combine related rows from two tables.",
    component: JoinTablesLesson,
  },
];

export default SQL_EXERCISES;
